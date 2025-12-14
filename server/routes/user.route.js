const loginmiddleware = require("../middleware/login.middleware");
const controller = require("../controllers/user.controller");

module.exports = (app) => {
	
	app.get("/user/:id", loginmiddleware, controller.user);

	app.put("/follow", loginmiddleware, controller.follow);

	app.put("/unfollow", loginmiddleware, controller.unfollow);

	app.get("/bookmarks", loginmiddleware, controller.bookmarks);

	app.put("/bookmark-post", loginmiddleware, controller.bookmarkPost);

	app.put("/remove-bookmark", loginmiddleware, controller.removeBookmark);

	app.put("/update-picture", loginmiddleware, controller.updatePicture);

	app.post("/users-research", controller.userSearch);
};
