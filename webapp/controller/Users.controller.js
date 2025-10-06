sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/odata/v2/ODataModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    //"user/alfa/user/model/formatter"
    "../controller/BaseController",
    "com/alfa/user/user/model/models",
  ],
  (
    Controller,
    MessageToast,
    MessageBox,
    JSONModel,
    ODataModel,
    Filter,
    FilterOperator,
    //formatter
    BaseController,
    models
  ) => {
    "use strict";

    return BaseController.extend("com.alfa.user.user.controller.Users", {
      //formatter: formatter,

      onInit() {
        // Verificar se o modelo está carregado
        const oModel = this.getView().getModel();

        // Verificar binding da tabela
        const oTable = this.byId("usersTable");

        if (oTable) {
          const oBinding = oTable.getBinding("items");

          // Verificar se há dados
          oTable.attachEventOnce("updateFinished", () => {});
        }
      },
      onSelectionChange(oEvent) {
        const oSelectedItem = oEvent.getParameter("listItem");
        if (oSelectedItem) {
          const sUserId = oSelectedItem.getBindingContext().getProperty("ID");
          this.navTo(sUserId);
        }
      },
      onSearch(oEvent) {
        const aFilters = [];
        const searchField = oEvent.getSource();
        const value = searchField.getValue();

        if (value && value.length > 0) {
          const userNameFilter = new Filter(
            "name",
            FilterOperator.Contains,
            value
          );
          aFilters.push(userNameFilter);
        }


        const userTable = this.byId("usersTable");
        const binding = userTable.getBinding("items");
        binding.filter(aFilters);
      },

      onClick(oEvent) {
        debugger;
        const oSource = oEvent.getSource();

        const oBindingContext = oSource.getBindingContext();

        if (!oBindingContext) {
          console.error("Binding Context é null/undefined!");
          return;
        }

        const sUserId = oBindingContext.getProperty("ID");

        this.navTo(sUserId);
      },

      navTo(userId) {
        const oComponent = this.getOwnerComponent();

        const oRouter = oComponent.getRouter();

        if (!oRouter) {
          console.error("Router não encontrado!");
          return;
        }

        oRouter.navTo("RouteUserDetail", {
          userId: userId,
        });
      },

      async getUser() {
        const oComponent = this.getOwnerComponent();
        const baseUrl = oComponent
          .getManifestObject()
          .resolveUri("user-api/currentUser");

        await fetch(baseUrl)
          .then((res) => {
            if (!res.ok) {
              throw new Error(String(res.status));
            }
            return res.json();
          })
          .then((data) => {
            this.setModel(data, "user");
          })
          .catch((oError) => {
            this.setModel({ scopes: ["ADMIN"] }, "user");
            MessageBox.error("Erro ao buscar informações do usuário!", {
              details: oError.message,
            });
          });
      },
      onRowPress: function (oEvent) {
        const oRowContext = oEvent.getParameter("rowContext");
        if (!oRowContext) return;

        const oUser = oRowContext.getObject();
        const sUserId = oUser.ID;

        const oRouter = this.getOwnerComponent().getRouter();
        oRouter.navTo("RouteUserDetail", {
          userId: sUserId,
        });

        // Ajusta o layout do FlexibleColumnLayout
        const oFlexibleColumnLayout = this.getView().getParent().byId("app");
        oFlexibleColumnLayout.setLayout("TwoColumnsMidExpanded");
      },
      handleCreateUser() {
        const oData = {
          name: "",
          email: "",
          status: "",
        };
        this.setModel(oData, "createUser");

        const viewId = this.getView().getId();

        if (!this._createDialog) {
          this._createDialog = sap.ui.xmlfragment(
            viewId,
            "com.alfa.user.user.view.fragments.CreateUser",
            this
          );
          this.getView().addDependent(this._createDialog);
        }

        this._createDialog.open();
      },
      onCreateUser() {
        debugger;
        const oCreateModel = this.getModel("createUser");
        const oData = oCreateModel.getData();

        if (!oData.name || !oData.email) {
          return MessageToast("Preencha os campos obrigatórios");
        }
        this.setBusy(true);
        const oModel = this.getView().getModel();

        models
          .createUser(oData)
          .then((res) => {
            MessageBox.success(`User '${res.name}' foi criado com sucesso`);
            oModel.refresh();
            this._createDialog.close();
          })
          .catch((oError) => {
            MessageBox.error(oError);
          })
          .finally(() => {
            this.setBusy(false);
          });
      },
      handleDeleteUser(oEvent) {
        const oSelectedItem = oEvent.getSource();
        const sUser = oSelectedItem.getBindingContext().getProperty("ID");
        const oModel = this.getModel();
        MessageBox.confirm("Tem certeza que deseja excluir este usuário?", {
          title: "Alerta",
          icon: MessageBox.Icon.WARNING,
          onClose: (oAction) => {
            if (oAction === MessageBox.Action.OK) {
              models
                .deleteUser(sUser)
                .then(() => {
                  oModel.refresh();
                  MessageBox.success(`Usuário removido com sucesso!`);
                })
                .catch((oError) => {
                  MessageBox.error(oError);
                });
            }
          },
        });
      },
      handleUpdateUser(oEvent) {
        const viewId = this.getView().getId();
        const oSelectedItem = oEvent.getSource();
        const oUser = oSelectedItem.getBindingContext().getObject();

        this.setModel(oUser, "editUser");
        if (!this._updateDialog) {
          this._updateDialog = sap.ui.xmlfragment(
            viewId,
            "com.alfa.user.user.view.fragments.EditUser",
            this
          );
          this.getView().addDependent(this._updateDialog);
        }

        this._updateDialog.open();
        console.log(oUser);
      },
      onEditUser() {
        debugger;
        this.setBusy(true);
        const oEditModel = this.getModel("editUser");
        const oData = oEditModel.getData();

        const oUpdatedUser = {
          ID: oData.ID,
          name: oData.name,
          email: oData.email,
        };

        const oModel = this.getModel();

        models
          .updateUser(oUpdatedUser.ID, oUpdatedUser)
          .then(() => {
            oModel.refresh();
            MessageBox.success(`Usuário atualizado com sucesso!`);
          })
          .catch((oError) => {
            MessageBox.error(oError);
          })
          .finally(() => {
            this._updateDialog.close();
            this.setBusy(false);
          });
      },
      onSearch(oEvent) {
        const aFilters = [];
        const searchField = oEvent.getSource();
        const value = searchField.getValue();

        if (value && value.length > 0) {
          const userNameFilter = new Filter(
            "name",
            FilterOperator.Contains,
            value
          );
          aFilters.push(userNameFilter);
        }
        const userList = this.byId("usersTableId");
        const items = userList.getBinding("name");
        items.filter(aFilters);
      },

      navTo(userId) {
        const oComponent = this.getOwnerComponent();
        const oRouter = oComponent.getRouter();

        oRouter.navTo("RouteUserDetail", {
          userId: userId,
        });
      },
      onCloseDialog(oEvent) {
        const dialog = oEvent.getSource().getParent();
        dialog.close();
      },
    });
  }
);
