export const config = (jwt) => {
	return {
		headers: {
			Authorization: "Bearer " + jwt,
		},
	};
};

export const CREATE_POST_URL = `http://localhost:5000/createpost`;

export const ALL_POST_URL = `http://localhost:5000/allpost`;

export const LOGIN_URL = `http://localhost:5000/signin`;

export const NEW_PWD_URL = `http://localhost:5000/new-pwd`;

export const MY_POST_URL = `http://localhost:5000/mypost`;

export const MY_BOOKMARKS_URL = `http://localhost:5000/bookmarks`;

export const RESET_PWD_URL = `http://localhost:5000/reset-pwd`;

export const SIGNUP_URL = `http://localhost:5000/signup`;

export const SUB_POST_URL = `http://localhost:5000/subspost`;
