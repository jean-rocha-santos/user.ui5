sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History",
    "sap/ui/model/json/JSONModel",
  ],
  (Controller, History, JSONModel) => {
    "use strict";

    return Controller.extend("com.alfa.user.user.controller.UsersDetail", {
      onInit() {
        const oComponent = this.getOwnerComponent();
        this.oRouter = oComponent.getRouter();

        const routeDetail = this.oRouter.getRoute("RouteUserDetail");
        routeDetail.attachPatternMatched(this.onObjectMatched, this);
        console.log("on init");
      },

      onObjectMatched(oEvent) {
        const oArgs = oEvent.getParameter("arguments");
        const sProducId = oArgs.userId;

        this.getView().bindElement({
          path: `/Products(${sProducId})`,
          parameters: {
            expand: "Category,Supplier,Order_Details",
          },
          events: {
            dataRequested: () => this.getView().setBusy(true),
            dataReceived: () => this.getView().setBusy(false),
          },
        });

        // const oProductModel = new JSONModel({
        //   productId: sProducId,
        // });

        this.setModel(new JSONModel({
                current: "TwoColumnsMidExpanded"
            }), "layout");
      },

      navBack() {
        const oHistory = History.getInstance();
        const sPreviousHash = oHistory.getPreviousHash();

        if (sPreviousHash !== undefined) {
          window.history.go(-1);
        } else {
          // const oComponent =this.getOwnerComponent();
          // const oRouter = oComponent.getRouter();

          this.oRouter.navTo("RouteUsers");
        }
      },
    });
  }
);
