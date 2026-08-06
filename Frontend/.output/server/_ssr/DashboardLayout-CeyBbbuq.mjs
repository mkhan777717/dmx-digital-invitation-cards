import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { _ as useNavigate, g as Link, l as useLocation } from "../_libs/@tanstack/react-router+[...].mjs";
import { O as Compass, S as LayoutDashboard, _ as Menu, a as User, b as LogOut, n as X, y as Mail } from "../_libs/lucide-react.mjs";
import { n as useAuth } from "./AuthContext-osDAmuYW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/DashboardLayout-CeyBbbuq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function DashboardLayout({ children }) {
	const { user, loading, logout } = useAuth();
	const navigate = useNavigate();
	const location = useLocation();
	const [mobileMenuOpen, setMobileMenuOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!loading && !user) navigate({ to: "/login" });
	}, [
		user,
		loading,
		navigate
	]);
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-sm tracking-widest text-gold animate-glow-pulse",
				children: "LOADING STUDIO..."
			})]
		})
	});
	if (!user) return null;
	const navLinks = [
		{
			label: "Dashboard",
			to: "/dashboard",
			icon: LayoutDashboard
		},
		{
			label: "Templates",
			to: "/templates",
			icon: Compass
		},
		{
			label: "My Invitations",
			to: "/my-invitations",
			icon: Mail
		},
		{
			label: "Profile & Settings",
			to: "/profile",
			icon: User
		}
	];
	const handleSignOut = async () => {
		try {
			await logout();
			navigate({ to: "/" });
		} catch (err) {
			console.error("Sign out failed", err);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen bg-background text-foreground flex flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-none fixed inset-0 z-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-radial-gradient" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -left-20 top-10 h-96 w-96 rounded-full bg-royal/30 blur-[150px]" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute right-[-10rem] top-1/3 h-96 w-96 rounded-full bg-gold/5 blur-[120px]" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "relative z-40 border-b border-white/5 bg-noir/40 backdrop-blur-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-7xl items-center justify-between px-6 py-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/dashboard",
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid h-9 w-9 place-items-center rounded-full glass",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-display text-gold-gradient text-base font-semibold",
									children: "I"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-lg tracking-wide",
								children: "Invite Studio"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "hidden items-center gap-1 md:flex",
							children: navLinks.map((link) => {
								const isActive = location.pathname === link.to;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: link.to,
									className: `flex items-center gap-2 rounded-full px-4 py-2 text-xs uppercase tracking-widest transition-all ${isActive ? "bg-gold/10 text-gold border border-gold/20" : "text-foreground/70 border border-transparent hover:bg-white/5 hover:text-foreground"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(link.icon, { size: 13 }), link.label]
								}, link.to);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hidden items-center gap-4 md:flex",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-foreground/60",
								children: ["Logged in as ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-gold font-medium",
									children: user.userName || user.email
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: handleSignOut,
								className: "flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-widest text-foreground/70 hover:border-gold/30 hover:text-foreground hover:bg-white/5 transition",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { size: 13 }), "Sign Out"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setMobileMenuOpen(!mobileMenuOpen),
							className: "rounded-lg p-2 text-foreground/75 hover:bg-white/5 hover:text-foreground md:hidden",
							children: mobileMenuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 20 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 20 })
						})
					]
				}), mobileMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-x-0 top-full z-40 border-b border-white/5 bg-noir/95 backdrop-blur-lg p-6 animate-reveal-down md:hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "flex flex-col gap-3",
						children: [
							navLinks.map((link) => {
								const isActive = location.pathname === link.to;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: link.to,
									onClick: () => setMobileMenuOpen(false),
									className: `flex items-center gap-3 rounded-2xl p-3 text-sm transition-all ${isActive ? "bg-gold/15 text-gold font-medium border border-gold/20" : "text-foreground/80 hover:bg-white/5"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(link.icon, { size: 16 }), link.label]
								}, link.to);
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px bg-white/10 my-2" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between p-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-foreground/50",
									children: user.userName || user.email
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => {
										setMobileMenuOpen(false);
										handleSignOut();
									},
									className: "flex items-center gap-2 text-xs text-rose-400 hover:text-rose-300 font-semibold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { size: 14 }), "Sign Out"]
								})]
							})
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "relative z-10 mx-auto w-full max-w-7xl flex-1 px-6 py-10",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "relative z-10 border-t border-white/5 bg-noir/20 py-8 text-center text-xs text-foreground/40",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" Invite Studio. Crafted with luxury guidelines."
				] })
			})
		]
	});
}
//#endregion
export { DashboardLayout as t };
