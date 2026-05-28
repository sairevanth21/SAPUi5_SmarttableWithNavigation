sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("smartcontrolss.controller.View1", {
        onInit() {
        },onBeforeRebindTable: function (oEvent) {
    var mBindingParams = oEvent.getParameter("bindingParams");

    if (!mBindingParams.parameters) {
        mBindingParams.parameters = {};
    }

    mBindingParams.parameters.expand = "Supplier,Category";
},
onPress: function (oEvent) {
    var sPath= oEvent.getSource().getBindingContext().getPath();

    this.getOwnerComponent().getRouter().navTo("Detail",{path:encodeURI(sPath)}
       );
}

    });
});