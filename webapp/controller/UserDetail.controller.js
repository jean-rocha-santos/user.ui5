sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox"
  ],
  (Controller, History, JSONModel, MessageBox) => {
    "use strict";
 
    return Controller.extend("com.alfa.user.user.controller.UserDetail", {
      onInit() {
        console.log("=== USERDETAIL CONTROLLER INIT ===");
        const oComponent = this.getOwnerComponent();
        this.oRouter = oComponent.getRouter();
        console.log("Router no UserDetail:", this.oRouter);
 
        const routeDetail = this.oRouter.getRoute("RouteUserDetail");
        console.log("Rota encontrada:", routeDetail);
       
        if (routeDetail) {
            routeDetail.attachPatternMatched(this.onObjectMatched, this);
            console.log("PatternMatched attached");
        } else {
            console.error("Rota RouteUserDetail não encontrada!");
        }
      },
 
      onObjectMatched(oEvent) {
        console.log("=== PATTERN MATCHED ===");
        const oArgs = oEvent.getParameter("arguments");
        console.log("Arguments:", oArgs);
       
        const sUserId = oArgs.userId; // Corrigido para userId
        console.log("User ID recebido:", sUserId);
 
        if (!sUserId) {
            console.error("User ID não recebido!");
            return;
        }
 
        // Buscar dados do usuário
        const oModel = this.getOwnerComponent().getModel();
        console.log("Model OData:", oModel);
       
        oModel.read(`/Users(${sUserId})`, {
            success: (oData) => {
                console.log("Dados do usuário carregados:", oData);
                const oUserModel = new JSONModel(oData);
                this.getView().setModel(oUserModel, "user");
            },
            error: (oError) => {
                console.error("Erro ao carregar usuário:", oError);
                MessageBox.error("Erro ao carregar dados do usuário: " + oError.message);
            }
        });
      },
 
      navBack() {
        const oHistory = History.getInstance();
        const sPreviousHash = oHistory.getPreviousHash();
 
        if (sPreviousHash !== undefined) {
          window.history.go(-1);
        } else {
          this.oRouter.navTo("RouteUsers");
        }
      }
    });
  }
);