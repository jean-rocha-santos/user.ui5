sap.ui.define([
    "sap/ui/model/odata/v2/ODataModel",
],
    function (ODataModel) {
        "use strict";
 
        return {
            init: function (oComponent) {
                this._oComponent = oComponent;
                const uri = "/odata/v2/Catalog/";
                const url = this._oComponent.getManifestObject().resolveUri(uri);
                this.odata = new ODataModel(url, { useBatch: false });
            },
            update: function (path, data, options = {}) {
                return new Promise((success, error) => {
                    this.odata.update(path, data, {
                        ...options,
                        success: (response) => {
                            success(response)
                        },
                        error
                    })
                })
            },
            remove: function (path, options = {}) {
                return new Promise((success, error) => {
                    this.odata.remove(path, {
                        ...options,
                        success: () => {
                            success()
                        },
                        error
                    })
                })
            },
            create: function (path, data, options = {}) {
                return new Promise((success, error) => {
                    this.odata.create(path, data, {
                        ...options,
                        success: (response) => {
                            return success(response)
                        },
                        error
                    })
                })
            },
 
        }
    }
)