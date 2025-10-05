sap.ui.define([
    "sap/ui/core/UIComponent",
    "com/alfa/user/user/model/models",
    "com/alfa/user/user/connection/connector"
], (UIComponent, models,connector) => {
    "use strict";

    return UIComponent.extend("com.alfa.user.user.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);

            // set the device model
            this.setModel(models.createDeviceModel(), "device");

            // enable routing
            this.getRouter().initialize();

            connector.init(this);
        }
    });
});