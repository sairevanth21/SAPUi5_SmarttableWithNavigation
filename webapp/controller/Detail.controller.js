sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/core/routing/History"
], (Controller,History) => {
  "use strict";

  return Controller.extend("smartcontrolss.controller.Detail", {
      onInit: function () {
        this.getOwnerComponent().getRouter()
        .getRoute("Detail")
        .attachPatternMatched(this._onObjectMatched, this);
},

_onObjectMatched: function (oEvent) {
    var sPath = decodeURIComponent(oEvent.getParameter("arguments").path);
    this.getView().bindElement(sPath);
},update: function () {

    // 1️⃣ Get view
    var oView = this.getView();

    // 2️⃣ Get model (OData Model)
    var oModel = oView.getModel();

    // 3️⃣ Get binding context path (selected record path)
    var sPath = oView.getBindingContext().getPath();

    // 4️⃣ Get updated data from UI (optional if TwoWay binding enabled)
    var oData = {
             // optional
        Name: oView.byId("idInputName")?.getValue(),
        Price: oView.byId("idInputPrice")?.getValue(),
        Description: oView.byId("idInputDesc")?.getValue()
    };

    // 👉 If TwoWay binding already enabled, you don't need oData
    // You can directly call update with empty object {}

    // 5️⃣ Call update
    oModel.update(sPath, oData, {
        success: function () {
            sap.m.MessageToast.show("Updated Successfully");
        },
        error: function () {
            sap.m.MessageToast.show("Update Failed");
        }
    });
},
   onNavBack() {
			const oHistory = History.getInstance();
			const sPreviousHash = oHistory.getPreviousHash();

			if (sPreviousHash !== undefined) {
				window.history.go(-1);
			} else {
				const oRouter = this.getOwnerComponent().getRouter();
				oRouter.navTo("RouteView1", {}, true);
			}
		}

  });
});