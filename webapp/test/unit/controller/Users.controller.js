/*global QUnit*/

sap.ui.define([
	"com/alfa/user/user/controller/Users.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Users Controller");

	QUnit.test("I should test the Users controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
