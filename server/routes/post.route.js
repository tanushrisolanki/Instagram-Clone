const controller = require("../controllers/post.controller");
const loginmiddleware = require("../middleware/login.middleware");

module.exports = (app) => {
	
	app.get("/allpost", loginmiddleware, controller.allPost);

	app.get("/subspost", loginmiddleware, controller.subPost);

	app.get("/mypost", loginmiddleware, controller.myPost);

	app.post("/createpost", loginmiddleware, controller.createPost);

	app.put("/like", loginmiddleware, controller.like);

	app.put("/Unlike", loginmiddleware, controller.unlike);

	app.put("/comment", loginmiddleware, controller.comment);

	app.delete("/deletepost/:postId", loginmiddleware, controller.deletePost);
};
