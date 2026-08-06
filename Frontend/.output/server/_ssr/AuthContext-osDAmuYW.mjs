import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { t as axios } from "../_libs/axios+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/AuthContext-osDAmuYW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var api = axios.create({
	baseURL: "http://localhost:5000/api",
	withCredentials: true,
	headers: { "Content-Type": "application/json" }
});
var USER_KEY = "premier_invites_user";
var authService = {
	async register(userName, email, password) {
		return (await api.post("/register", {
			userName,
			email,
			password
		})).data;
	},
	async login(email, password) {
		const response = await api.post("/login", {
			email,
			password
		});
		const user = {
			email,
			userName: email.split("@")[0]
		};
		localStorage.setItem(USER_KEY, JSON.stringify(user));
		return response.data;
	},
	async logout() {
		const response = await api.post("/logout");
		localStorage.removeItem(USER_KEY);
		return response.data;
	},
	getCurrentUser() {
		try {
			const userStr = localStorage.getItem(USER_KEY);
			return userStr ? JSON.parse(userStr) : null;
		} catch {
			return null;
		}
	},
	setCurrentUser(user) {
		if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
		else localStorage.removeItem(USER_KEY);
	}
};
var AuthContext = (0, import_react.createContext)(null);
function AuthProvider({ children }) {
	const [user, setUser] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		const cachedUser = authService.getCurrentUser();
		if (cachedUser) setUser(cachedUser);
		setLoading(false);
	}, []);
	const login = async (email, password) => {
		setLoading(true);
		try {
			await authService.login(email, password);
			const loggedUser = authService.getCurrentUser();
			setUser(loggedUser);
			return loggedUser;
		} finally {
			setLoading(false);
		}
	};
	const register = async (userName, email, password) => {
		setLoading(true);
		try {
			await authService.register(userName, email, password);
		} finally {
			setLoading(false);
		}
	};
	const logout = async () => {
		setLoading(true);
		try {
			await authService.logout();
			setUser(null);
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthContext.Provider, {
		value: {
			user,
			loading,
			login,
			register,
			logout,
			setUser
		},
		children
	});
}
function useAuth() {
	const context = (0, import_react.useContext)(AuthContext);
	if (!context) throw new Error("useAuth must be used within an AuthProvider");
	return context;
}
//#endregion
export { useAuth as n, AuthProvider as t };
