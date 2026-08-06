import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { E as CreditCard, a as User, c as ShieldCheck, j as CircleCheck, x as Lock } from "../_libs/lucide-react.mjs";
import { n as useAuth } from "./AuthContext-osDAmuYW.mjs";
import { t as DashboardLayout } from "./DashboardLayout-CeyBbbuq.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile-DLFlReWj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProfilePage() {
	const { user } = useAuth();
	const [activeTab, setActiveTab] = (0, import_react.useState)("profile");
	const [username, setUsername] = (0, import_react.useState)(user?.userName || "");
	const [email, setEmail] = (0, import_react.useState)(user?.email || "");
	const [notification, setNotification] = (0, import_react.useState)("");
	const handleSaveProfile = (e) => {
		e.preventDefault();
		setNotification("Profile details updated successfully!");
		setTimeout(() => setNotification(""), 3e3);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-10 animate-reveal-up max-w-5xl mx-auto",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "border-b border-white/5 pb-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "font-display text-4xl text-foreground",
				children: ["Bespoke ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
					className: "text-gold-gradient not-italic",
					children: "Settings"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-foreground/60",
				children: "Configure your publisher details, security keys, and monthly subscription tiers."
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-1 gap-8 lg:grid-cols-[1fr_3fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-col gap-2",
				children: [
					{
						id: "profile",
						label: "General",
						icon: User
					},
					{
						id: "security",
						label: "Security",
						icon: Lock
					},
					{
						id: "billing",
						label: "Billing & Plans",
						icon: CreditCard
					}
				].map((tab) => {
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActiveTab(tab.id),
						className: `flex items-center gap-3 rounded-2xl p-4 text-xs uppercase tracking-widest text-left transition ${activeTab === tab.id ? "bg-gold/10 text-gold border border-gold/20" : "bg-white/5 text-foreground/75 border border-white/5 hover:border-white/20"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(tab.icon, { size: 14 }), tab.label]
					}, tab.id);
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "glass gradient-border rounded-3xl p-6 sm:p-10 relative overflow-hidden bg-noir/20",
				children: [
					notification && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3.5 text-xs text-emerald-400",
						children: notification
					}),
					activeTab === "profile" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSaveProfile,
						className: "space-y-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-2xl text-foreground border-b border-white/5 pb-4",
								children: "General Profile Info"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 gap-5 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs uppercase tracking-widest text-foreground/60",
										children: "Studio Username"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										value: username,
										onChange: (e) => setUsername(e.target.value),
										className: "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground outline-none focus:border-gold/50 focus:bg-white/10 transition"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-xs uppercase tracking-widest text-foreground/60",
										children: "Email Address"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "email",
										value: email,
										onChange: (e) => setEmail(e.target.value),
										className: "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground outline-none focus:border-gold/50 focus:bg-white/10 transition"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "pt-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									className: "btn-gold btn-gold-hover !py-3 !px-8 text-xs uppercase tracking-widest",
									children: "Save General Changes"
								})
							})
						]
					}),
					activeTab === "security" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-2xl text-foreground border-b border-white/5 pb-4",
								children: "Credentials & Shield"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4 max-w-md",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-xs uppercase tracking-widest text-foreground/60",
											children: "Current Password"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "password",
											placeholder: "••••••••••••",
											className: "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground outline-none focus:border-gold/50 focus:bg-white/10 transition"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-xs uppercase tracking-widest text-foreground/60",
											children: "New Password"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "password",
											placeholder: "Enter new password...",
											className: "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground outline-none focus:border-gold/50 focus:bg-white/10 transition"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-xs uppercase tracking-widest text-foreground/60",
											children: "Confirm New Password"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "password",
											placeholder: "Confirm new password...",
											className: "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground outline-none focus:border-gold/50 focus:bg-white/10 transition"
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "pt-4 flex gap-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => {
										setNotification("Security password keys modified successfully!");
										setTimeout(() => setNotification(""), 3e3);
									},
									className: "btn-gold btn-gold-hover !py-3 !px-8 text-xs uppercase tracking-widest",
									children: "Modify Passwords"
								})
							})
						]
					}),
					activeTab === "billing" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b border-white/5 pb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-2xl text-foreground",
								children: "Subscription Studio Tiers"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1 text-[10px] uppercase tracking-widest text-emerald-400 font-semibold flex items-center gap-1.5 animate-pulse",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 12 }), "Active: Signature Tier"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 gap-6 md:grid-cols-3",
							children: [
								{
									name: "Essential",
									price: "$19",
									desc: "Perfect for intimate family events.",
									features: [
										"3 invitations / month",
										"RSVP tracking",
										"Standard audio soundtrack",
										"Email support"
									]
								},
								{
									name: "Signature",
									price: "$49",
									desc: "Recommended for weddings & large scale events.",
									features: [
										"Unlimited invites",
										"Full luxury template catalog",
										"Dynamic ambient audio presets",
										"Detailed guest count analytics",
										"Priority concierge assistance"
									],
									active: true
								},
								{
									name: "Atelier",
									price: "Custom",
									desc: "For brands, high-profile galas & art galleries.",
									features: [
										"Bespoke tailored assets",
										"Custom typography & motif matching",
										"Envelope printed deliveries",
										"24/7 dedicated support representative"
									]
								}
							].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `rounded-2xl p-5 border flex flex-col justify-between ${p.active ? "border-gold/50 bg-gold/5" : "border-white/10 bg-white/5"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "font-display text-lg text-foreground",
										children: p.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] text-foreground/50 mt-1",
										children: p.desc
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "my-4 flex items-end gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-display text-3xl text-gold-gradient font-bold",
											children: p.price
										}), p.price !== "Custom" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] text-foreground/45 mb-1.5",
											children: "/mo"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "space-y-2 mt-4 pt-4 border-t border-white/5 text-[11px] text-foreground/80 leading-normal",
										children: p.features.map((f, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex items-start gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
												size: 12,
												className: "text-gold shrink-0 mt-0.5"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: f })]
										}, idx))
									})
								] }), !p.active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => {
										setNotification(`Request to modify subscription to ${p.name} tier submitted.`);
										setTimeout(() => setNotification(""), 3e3);
									},
									className: "mt-6 w-full rounded-full border border-white/10 py-2 text-[10px] uppercase tracking-widest text-foreground/70 hover:border-gold hover:text-gold transition font-medium",
									children: "Select Plan"
								})]
							}, p.name))
						})]
					})
				]
			})]
		})]
	}) });
}
//#endregion
export { ProfilePage as component };
