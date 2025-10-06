sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function(Controller, JSONModel) {
    "use strict";
 
    return Controller.extend("com.alfa.user.user.controller.App", {
        onInit: function() {
            console.log("=== APP CONTROLLER INIT ===");
           
            // Set initial layout
            var oViewModel = new JSONModel({
                layout: "OneColumn"
            });
            this.getView().setModel(oViewModel, "layout");
 
            this.getOwnerComponent().getRouter().attachRouteMatched(this.onRouteMatched, this);
        },
 
        onRouteMatched: function(oEvent) {
            console.log("=== ROUTE MATCHED ===");
            var oModel = this.getView().getModel("layout");
            var sRouteName = oEvent.getParameter("name");
            var oArguments = oEvent.getParameter("arguments");
 
            console.log("Route name:", sRouteName);
            console.log("Route arguments:", oArguments);
 
            if (sRouteName === "RouteUserDetail") {
                oModel.setProperty("/layout", "TwoColumnsMidExpanded");
                console.log("Layout changed to TwoColumnsMidExpanded");
            } else if (sRouteName === "RouteUsers") {
                oModel.setProperty("/layout", "OneColumn");
                console.log("Layout changed to OneColumn");
            }
        },
 
        onStateChanged: function(oEvent) {
            var oModel = this.getView().getModel("layout");
            var sLayout = oEvent.getParameter("layout");
            console.log("State changed to layout:", sLayout);
           
            // Update the model
            oModel.setProperty("/layout", sLayout);
        }
    });
});
 