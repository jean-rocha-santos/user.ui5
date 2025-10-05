sap.ui.define(
  ["sap/ui/core/mvc/Controller", "sap/ui/model/json/JSONModel"],
  function (BaseController, JSONModel) {
    "use strict";

    return BaseController.extend(
      "com.alfa.user.user.controller.BaseController",
      {

        setBusy(boolean){
          return this.getView().getModel(boolean);
        },
        getModel: function (sModelName) {
          return this.getView().getModel(sModelName);
        },

        setModel: function (oModel, sModelName) {
          return this.getView().setModel(new JSONModel(oModel), sModelName);
        },
      }
    );
  }
);
