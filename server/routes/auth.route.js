const controller = require("../controllers/auth.controller");

module.exports = (app) => {
	
	app.post("/signup", controller.signup);

	app.post("/signin", controller.signin);

	app.post("/reset-pwd", controller.resetPwd);

	app.post("/new-pwd", controller.newPwd);
};
