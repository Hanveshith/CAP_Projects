sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"deployment/modulename/test/integration/pages/orderHeaderList",
	"deployment/modulename/test/integration/pages/orderHeaderObjectPage",
	"deployment/modulename/test/integration/pages/orderItemsObjectPage"
], function (JourneyRunner, orderHeaderList, orderHeaderObjectPage, orderItemsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('deployment/modulename') + '/test/flp.html#app-preview',
        pages: {
			onTheorderHeaderList: orderHeaderList,
			onTheorderHeaderObjectPage: orderHeaderObjectPage,
			onTheorderItemsObjectPage: orderItemsObjectPage
        },
        async: true
    });

    return runner;
});

