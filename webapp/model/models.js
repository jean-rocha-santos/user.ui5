sap.ui.define(
  [
    "sap/ui/model/json/JSONModel",
    "sap/ui/Device",
    "com/alfa/user/user/connection/connector",
  ],
  function (JSONModel, Device, connector) {
    "use strict";

    return {
      /**
       * Provides runtime information for the device the UI5 app is running on as a JSONModel.
       * @returns {sap.ui.model.json.JSONModel} The device model.
       */
      createDeviceModel: function () {
        var oModel = new JSONModel(Device);
        oModel.setDefaultBindingMode("OneWay");
        return oModel;
      },
      createUser: function (data) {
        return connector.create("/Users", data);
      },
      deleteUser: function (sUserID) {
        return connector.remove(`/Users(${sUserID})`);
      },
      updateUser: function (sUserID, data) {
        return connector.update(`/Users(${sUserID})`, data);
      },
    };
  }
);
