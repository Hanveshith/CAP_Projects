sap.ui.define(
    ["sap/fe/core/AppComponent"],
    function (Component) {
        "use strict";

        return Component.extend("deployment.modulename.Component", {
            metadata: {
                manifest: "json"
            }
        });
    }
);