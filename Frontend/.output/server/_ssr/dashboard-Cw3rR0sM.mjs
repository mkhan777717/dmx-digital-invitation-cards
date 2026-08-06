import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { _ as useNavigate, g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as Clock, C as FileText, F as Calendar, I as ArrowRight, M as CircleCheckBig, d as Plus, o as Trash2, p as Pen, w as Eye } from "../_libs/lucide-react.mjs";
import { t as DashboardLayout } from "./DashboardLayout-CeyBbbuq.mjs";
import { t as templateService } from "./template.service-DsvisKAc.mjs";
import { t as invitationService } from "./invitation.service-Df8xh253.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dashboard-Cw3rR0sM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Dashboard() {
	useNavigate();
	const [invitations, setInvitations] = (0, import_react.useState)([]);
	const [templates, setTemplates] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		async function loadData() {
			try {
				const [invs, tpls] = await Promise.all([invitationService.getInvitations(), templateService.getTemplates()]);
				setInvitations(invs);
				setTemplates(tpls);
			} catch (err) {
				console.error("Error loading dashboard data", err);
			} finally {
				setLoading(false);
			}
		}
		loadData();
	}, []);
	const handleDelete = async (id, e) => {
		e.preventDefault();
		if (confirm("Are you sure you want to delete this invitation?")) try {
			await invitationService.deleteInvitation(id);
			const updated = await invitationService.getInvitations();
			setInvitations(updated);
		} catch (err) {
			alert("Failed to delete invitation");
		}
	};
	const getTemplateImage = (tplId) => {
		const tpl = templates.find((t) => t._id === tplId);
		return tpl ? tpl.previewImage : "";
	};
	const getTemplateTitle = (tplId) => {
		const tpl = templates.find((t) => t._id === tplId);
		return tpl ? tpl.title : "Luxury Template";
	};
	const totalInvites = invitations.length;
	const publishedInvites = invitations.filter((i) => i.status === "Published").length;
	const pendingInvites = invitations.filter((i) => i.paymentStatus === "Pending").length;
	const mockPageViews = totalInvites * 342 + 45;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-10 animate-reveal-up",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-white/5 pb-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "font-display text-4xl text-foreground",
					children: ["Your Studio ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
						className: "text-gold-gradient not-italic",
						children: "Dashboard"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-foreground/60",
					children: "Manage your bespoke digital invitation campaigns and templates."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/templates",
					className: "btn-gold btn-gold-hover self-start text-xs uppercase tracking-widest gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 14 }), "Create Invitation"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					{
						label: "Total Campaigns",
						val: totalInvites,
						desc: "Created campaigns",
						icon: FileText
					},
					{
						label: "Live Invitations",
						val: publishedInvites,
						desc: "Published and active",
						icon: CircleCheckBig
					},
					{
						label: "Pending Payments",
						val: pendingInvites,
						desc: "Awaiting settlement",
						icon: Clock
					},
					{
						label: "Estimated Page Views",
						val: totalInvites > 0 ? mockPageViews.toLocaleString() : 0,
						desc: "Total guest impressions",
						icon: Eye
					}
				].map((stat, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "glass gradient-border rounded-3xl p-6 relative overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute right-4 top-4 text-gold/30",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(stat.icon, { size: 22 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs uppercase tracking-widest text-foreground/50",
							children: stat.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 font-display text-3xl text-gold-gradient",
							children: stat.val
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs text-foreground/40",
							children: stat.desc
						})
					]
				}, i))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-8 lg:grid-cols-[2fr_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl text-foreground",
							children: "Recent Campaigns"
						}), invitations.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/my-invitations",
							className: "text-xs text-gold/80 hover:text-gold flex items-center gap-1 transition",
							children: ["View All ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 12 })]
						})]
					}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "glass rounded-3xl p-10 flex justify-center items-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-6 w-6 animate-spin rounded-full border-2 border-gold border-t-transparent" })
					}) : invitations.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass rounded-3xl p-10 text-center border border-dashed border-white/10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-foreground/50 mb-6",
							children: "No invitation campaigns created yet."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/templates",
							className: "btn-gold btn-gold-hover text-xs uppercase tracking-widest",
							children: "Browse Templates"
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-4",
						children: invitations.slice(0, 3).map((inv) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "glass gradient-border rounded-3xl p-5 flex flex-col sm:flex-row gap-5 items-center justify-between hover:border-gold/30 transition",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4 w-full sm:w-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-16 w-16 rounded-2xl overflow-hidden bg-noir border border-white/10 shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: getTemplateImage(inv.templateId),
										alt: "",
										className: "h-full w-full object-cover"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded-full bg-white/5 border border-white/5 px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-gold",
											children: getTemplateTitle(inv.templateId)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-display text-lg text-foreground mt-1 truncate",
											children: inv.eventDetails.brideName && inv.eventDetails.groomName ? `${inv.eventDetails.brideName} & ${inv.eventDetails.groomName}` : inv.eventDetails.celebrantName || inv.eventDetails.eventTitle || "Bespoke Invitation"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs text-foreground/45 flex items-center gap-1 mt-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { size: 11 }),
												" ",
												inv.eventDetails.date || "Date Undefined"
											]
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 border-white/5 pt-4 sm:pt-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col items-end gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `rounded-full px-2.5 py-0.5 text-[9px] uppercase tracking-widest font-semibold border ${inv.status === "Published" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-amber-500/10 text-amber-400 border-amber-500/20"}`,
										children: inv.status
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[10px] text-foreground/40",
										children: ["Payment: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: inv.paymentStatus === "Paid" ? "text-emerald-400" : "text-amber-400",
											children: inv.paymentStatus
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [
										inv.status === "Published" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: `/invitations/${inv._id}`,
											className: "p-2.5 rounded-full glass hover:text-gold transition border border-white/10",
											title: "View Live Website",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 14 })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: `/create`,
											search: { id: inv._id },
											className: "p-2.5 rounded-full glass hover:text-gold transition border border-white/10",
											title: "Edit Details",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pen, { size: 14 })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: (e) => handleDelete(inv._id, e),
											className: "p-2.5 rounded-full glass hover:text-rose-400 transition border border-white/10",
											title: "Delete Campaign",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
										})
									]
								})]
							})]
						}, inv._id))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl text-foreground",
						children: "Quick Tools"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass gradient-border rounded-3xl p-6 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/templates",
								className: "flex items-center justify-between rounded-2xl bg-white/5 border border-white/5 p-4 hover:border-gold/30 hover:bg-white/10 transition group",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-sm font-medium text-foreground",
									children: "Browse Art Library"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-foreground/50 mt-1",
									children: "Select designers' couture templates"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
									size: 14,
									className: "text-gold opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/profile",
								className: "flex items-center justify-between rounded-2xl bg-white/5 border border-white/5 p-4 hover:border-gold/30 hover:bg-white/10 transition group",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "text-sm font-medium text-foreground",
									children: "Billing & Subscriptions"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-foreground/50 mt-1",
									children: "Manage Atelier / Signature subscription"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
									size: 14,
									className: "text-gold opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-gold/20 bg-gold/5 p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-sm font-medium text-gold",
										children: "Concierge Service"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-foreground/70 mt-1.5 leading-relaxed",
										children: "Need custom fine paper foils or design changes reviewed by our master art director? Contact our studio support."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "mailto:concierge@invitestudio.com",
										className: "inline-block mt-3 text-xs font-semibold text-gold hover:underline",
										children: "Email Concierge →"
									})
								]
							})
						]
					})]
				})]
			})
		]
	}) });
}
//#endregion
export { Dashboard as component };
