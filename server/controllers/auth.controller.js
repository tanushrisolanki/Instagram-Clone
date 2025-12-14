const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");

const User = require("../models/user.model");

exports.signup = (req, res) => {
	const { name, email, password } = req.body;
	
	if (!name || !password || !email) {
		return res.json({ error: "Please submit all required field" });
	}
	
	User.findOne({ Email: email })
		.then((savedUser) => {
			
			if (savedUser) {
				return res.json({ error: "This Email Is Already Used !" });
			}
			
			bcrypt.hash(password, 12).then((hashedPwd) => {
				const user = new User({
					Name: name,
					Email: email,
					Password: hashedPwd,
				});
				
				user.save()
					.then((user) => {
						res.json({ message: "Saved successfully " });
					})
					.catch((err) => {
						console.log(err);
					});
			});
		})
		.catch((err) => {
			console.log(err);
		});
};


exports.signin = (req, res) => {
	const { email, password } = req.body;
	
	if (!email || !password) {
		return res.json({ error: "Please provide Email or Password" });
	}
	
	User.findOne({ Email: email })
		.then((savedUser) => {
			if (!savedUser) {
				return res.json({ error: "Invalid Email or Password" });
			}
			bcrypt.compare(password, savedUser.Password).then((doMatch) => {
				if (doMatch) {
					
					const token = jwt.sign({ _id: savedUser._id }, process.env.JWT_SECRET);
					
					const { _id, Name, Email, Followers, Following, Bookmarks } = savedUser;
					res.json({ token, user: { _id, Name, Email, Followers, Following, Bookmarks } });
				} else {
					return res.json({
						error: "Invalid Email or Password",
					});
				}
			});
		})
		.catch((err) => {
			console.log(err);
		});
};


exports.resetPwd = (req, res) => {
	crypto.randomBytes(32, (err, buffer) => {
		if (err) {
			console.log(err);
		}
		const token = buffer.toString("hex");
		User.findOne({ Email: req.body.email }).then((user) => {
			if (!user) {
				console.log("simple check of the error source");
				return res.json({ error: "No User exists with that email" });
			}

			user.ResetToken = token;
			user.ExpirationToken = Date.now() + 600000; 
			user.save().then((result) => {
				res.json({ message: "check your Email Inbox" });
			});
		});
	});
};


exports.newPwd = (req, res) => {
	const Password = req.body.password;
	const Token = req.body.token;
	User.findOne({ ResetToken: Token, ExpirationToken: { $gt: Date.now() } })
		.then((user) => {
			if (!user) {
				return res.status(422).json({ error: "Session expired ! Try Again with a new Request" });
			}
			bcrypt.hash(Password, 12).then((HashPwd) => {
				user.password = HashPwd;
				user.ResetToken = undefined;
				user.ExpirationToken = undefined;
				user.save().then((result) => {
					res.json({ message: "Password Updated successfully" });
				});
			});
		})
		.catch((err) => {
			console.log(err);
		});
};
