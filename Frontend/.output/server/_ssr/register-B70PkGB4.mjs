import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { _ as useNavigate, g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as useAuth } from "./AuthContext-osDAmuYW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/register-B70PkGB4.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Register() {
	const { register } = useAuth();
	const navigate = useNavigate();
	const [userName, setUserName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirmPassword, setConfirmPassword] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [success, setSuccess] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const handleSubmit = async (e) => {
		e.preventDefault();
		setError("");
		setSuccess("");
		if (password !== confirmPassword) {
			setError("Passwords do not match.");
			return;
		}
		setLoading(true);
		try {
			await register(userName, email, password);
			setSuccess("Account created successfully! Redirecting to sign in...");
			setTimeout(() => {
				navigate({ to: "/login" });
			}, 2e3);
		} catch (err) {
			setError(err.response?.data?.message || "Something went wrong. Please check details and try again.");
			setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative flex min-h-screen items-center justify-center overflow-hidden px-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute right-[-5rem] top-1/4 h-80 w-80 rounded-full bg-royal blur-[120px] opacity-60 animate-float-slow" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute -left-20 bottom-10 h-72 w-72 rounded-full bg-gold/15 blur-[100px] animate-float-slower" }),
			[
				{
					top: "20%",
					left: "15%",
					delay: "0.2s"
				},
				{
					top: "80%",
					left: "10%",
					delay: "1.4s"
				},
				{
					top: "15%",
					left: "75%",
					delay: "0.8s"
				},
				{
					top: "70%",
					left: "80%",
					delay: "2.1s"
				}
			].map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sparkle-dot absolute block h-1.5 w-1.5 rounded-full bg-gold/70 animate-sparkle",
				style: {
					top: s.top,
					left: s.left,
					animationDelay: s.delay
				}
			}, i)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md animate-reveal-up",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-6 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "inline-flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid h-12 w-12 place-items-center rounded-full glass",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-gold-gradient text-xl",
								children: "I"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-2xl tracking-wide",
							children: "Invite Studio"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-foreground/50 uppercase tracking-[0.2em]",
						children: "Join Invite Studio"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass-strong gradient-border rounded-3xl p-8 sm:p-10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl text-center mb-5 text-foreground",
							children: "Create Account"
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-5 rounded-xl border border-destructive/20 bg-destructive/10 px-4 py-3 text-xs text-rose-400",
							children: error
						}),
						success && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-400",
							children: success
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSubmit,
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs uppercase tracking-widest text-foreground/60 mb-1.5",
									children: "Username"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									value: userName,
									onChange: (e) => setUserName(e.target.value),
									placeholder: "choose a username...",
									className: "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 outline-none transition focus:border-gold/50 focus:bg-white/10"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs uppercase tracking-widest text-foreground/60 mb-1.5",
									children: "Email Address"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "email",
									required: true,
									value: email,
									onChange: (e) => setEmail(e.target.value),
									placeholder: "enter your email...",
									className: "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 outline-none transition focus:border-gold/50 focus:bg-white/10"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs uppercase tracking-widest text-foreground/60 mb-1.5",
									children: "Password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "password",
									required: true,
									value: password,
									onChange: (e) => setPassword(e.target.value),
									placeholder: "create a secure password...",
									className: "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 outline-none transition focus:border-gold/50 focus:bg-white/10"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-xs uppercase tracking-widest text-foreground/60 mb-1.5",
									children: "Confirm Password"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "password",
									required: true,
									value: confirmPassword,
									onChange: (e) => setConfirmPassword(e.target.value),
									placeholder: "re-enter your password...",
									className: "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 outline-none transition focus:border-gold/50 focus:bg-white/10"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									disabled: loading,
									className: "btn-gold btn-gold-hover w-full py-3.5 mt-3 text-sm select-none",
									children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
											className: "animate-spin h-4 w-4 text-noir",
											fill: "none",
											viewBox: "0 0 24 24",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												className: "opacity-25",
												cx: "12",
												cy: "12",
												r: "10",
												stroke: "currentColor",
												strokeWidth: "4"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												className: "opacity-75",
												fill: "currentColor",
												d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
											})]
										}), "Registering..."]
									}) : "Create Account"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 text-center text-xs text-foreground/50 border-t border-white/10 pt-5",
							children: [
								"Already have an account?",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/login",
									className: "text-gold/85 hover:text-gold font-semibold transition",
									children: "Sign In"
								})
							]
						})
					]
				})]
			})
		]
	});
}
//#endregion
export { Register as component };
