import React, { useEffect, useContext } from "react";
import { Route, Switch, BrowserRouter, Redirect } from "react-router-dom";

import AuthContext from "../contexts/auth/Auth.context";
import ProtectedRoute from "./ProtectedRoute";

import Home from "../screens/Home";
import Login from "../screens/Login";
import Signup from "../screens/Signup";
import CreatePost from "../screens/CreatePost.js";
import Profile from "../screens/Profile";
import UserProfile from "../screens/UserProfile";
import SubscribePost from "../screens/SubscribePosts";
import Reset from "../screens/ResetPassword.js";
import NewPass from "../screens/NewPassword.js";

const Routing = () => {
	const { state } = useContext(AuthContext);

	useEffect(() => {
		state.isAuthenticated ? <Redirect to="/" /> : <Redirect to="/login" />;
	});

	return (
		<BrowserRouter>
			<Switch>
				
				<Route exact path="/login" component={Login} />
				<Route exact path="/signup" component={Signup} />
				<Route exact path="/reset" component={Reset} />
				<Route exact path="/reset/:token" component={NewPass} />

				<ProtectedRoute exact path="/" component={SubscribePost} />
				<ProtectedRoute exact path="/explore" component={Home} />
				<ProtectedRoute exact path="/create" component={CreatePost} />
				<ProtectedRoute exact path="/profile" component={Profile} />
				<ProtectedRoute exact path="/profile/:userid" component={UserProfile} />

			</Switch>
		</BrowserRouter>
	);
};

export default Routing;
