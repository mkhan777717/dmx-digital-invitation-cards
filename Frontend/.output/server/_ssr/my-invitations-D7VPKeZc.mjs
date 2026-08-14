import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { _ as useNavigate, g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { F as Calendar, d as Plus, l as Search, o as Trash2, p as Pen, w as Eye } from "../_libs/lucide-react.mjs";
import { t as DashboardLayout } from "./DashboardLayout-CeyBbbuq.mjs";
import { t as templateService } from "./template.service-DsvisKAc.mjs";
import { t as invitationService } from "./invitation.service-Df8xh253.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/my-invitations-D7VPKeZc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function MyInvitations() {
	useNavigate();
	const [invitations, setInvitations] = (0, import_react.useState)([]);
	const [templates, setTemplates] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [search, setSearch] = (0, import_react.useState)("");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("All");
	const [sortBy, setSortBy] = (0, import_react.useState)("newest");
	(0, import_react.useEffect)(() => {
		async function loadData() {
			try {
				const [invs, tpls] = await Promise.all([invitationService.getInvitations(), templateService.getTemplates()]);
				setInvitations(invs);
				setTemplates(tpls);
			} catch (err) {
				console.error("Error loading invitations", err);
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
	const getTemplateTitle = (tplId) => {
		const tpl = templates.find((t) => t._id === tplId);
		return tpl ? tpl.title : "Luxury Template";
	};
	const getTemplateImage = (tplId) => {
		const tpl = templates.find((t) => t._id === tplId);
		return tpl ? tpl.previewImage : "";
	};
	const filteredInvitations = invitations.filter((inv) => {
		const matchSearch = getTemplateTitle(inv.templateId).toLowerCase().includes(search.toLowerCase()) || inv.eventDetails.brideName && inv.eventDetails.brideName.toLowerCase().includes(search.toLowerCase()) || inv.eventDetails.groomName && inv.eventDetails.groomName.toLowerCase().includes(search.toLowerCase()) || inv.eventDetails.celebrantName && inv.eventDetails.celebrantName.toLowerCase().includes(search.toLowerCase()) || inv.eventDetails.venue && inv.eventDetails.venue.toLowerCase().includes(search.toLowerCase());
		const matchStatus = statusFilter === "All" || inv.status === statusFilter;
		return matchSearch && matchStatus;
	}).sort((a, b) => {
		if (sortBy === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
		else if (sortBy === "oldest") return new Date(a.createdAt) - new Date(b.createdAt);
		else if (sortBy === "eventDate") return new Date(a.eventDetails.date || 0) - new Date(b.eventDetails.date || 0);
		return 0;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-10 animate-reveal-up",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-white/5 pb-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "font-display text-4xl text-foreground",
					children: ["Bespoke ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
						className: "text-gold-gradient not-italic",
						children: "Campaigns"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-foreground/60",
					children: "Overview of all drafts, pending settlements, and live digital invitation websites."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative w-full max-w-xs sm:w-60",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 14 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							placeholder: "Search campaigns...",
							value: search,
							onChange: (e) => setSearch(e.target.value),
							className: "w-full rounded-full border border-white/10 bg-white/5 py-2 pl-10 pr-5 text-xs text-foreground placeholder:text-foreground/35 outline-none transition focus:border-gold/50 focus:bg-white/10"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/templates",
						className: "btn-gold btn-gold-hover !py-2 !px-5 text-xs uppercase tracking-widest gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 14 }), "New Invite"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						"All",
						"Published",
						"Draft"
					].map((status) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setStatusFilter(status),
						className: `rounded-full px-4 py-1.5 text-xs uppercase tracking-wider transition ${statusFilter === status ? "bg-gold/15 text-gold border border-gold/30 font-medium" : "bg-white/5 text-foreground/60 border border-white/5 hover:border-white/20"}`,
						children: status
					}, status))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-foreground/45",
						children: "Sort By:"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: sortBy,
						onChange: (e) => setSortBy(e.target.value),
						className: "bg-noir border border-white/10 rounded-full px-4 py-1.5 text-foreground/80 text-xs outline-none focus:border-gold/50 cursor-pointer",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "newest",
								children: "Created Date (Newest)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "oldest",
								children: "Created Date (Oldest)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "eventDate",
								children: "Event Date (Ascending)"
							})
						]
					})]
				})]
			}),
			loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex justify-center items-center py-20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" })
			}) : filteredInvitations.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "glass rounded-3xl p-16 text-center border border-dashed border-white/10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-foreground/50",
					children: "No campaigns found matching selected settings."
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3",
				children: filteredInvitations.map((inv) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "glass gradient-border rounded-3xl overflow-hidden flex flex-col justify-between hover:border-gold/30 transition-all duration-300",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative aspect-[16/9] overflow-hidden bg-noir border-b border-white/5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: getTemplateImage(inv.templateId),
								alt: "",
								className: "w-full h-full object-cover opacity-60"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-noir/90 to-transparent" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute left-4 top-4 rounded-full glass border border-white/10 px-2.5 py-0.5 text-[9px] uppercase tracking-widest text-gold font-semibold",
								children: getTemplateTitle(inv.templateId)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `absolute right-4 top-4 rounded-full px-2.5 py-0.5 text-[9px] uppercase tracking-widest border font-semibold ${inv.status === "Published" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-amber-500/10 text-amber-400 border-amber-500/20"}`,
								children: inv.status
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-6 space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-xl text-foreground",
							children: inv.eventDetails.brideName && inv.eventDetails.groomName ? `${inv.eventDetails.brideName} & ${inv.eventDetails.groomName}` : inv.eventDetails.celebrantName || inv.eventDetails.eventTitle || "Bespoke Invitation"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 text-xs text-foreground/60 font-medium",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
									size: 13,
									className: "text-gold/60 shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Date: ", inv.eventDetails.date || "Undefined"] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "truncate max-w-full",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Venue: ", inv.eventDetails.venue || "Undefined"] })
							})]
						})]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-t border-white/5 p-5 bg-noir/20 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[9px] uppercase tracking-widest text-foreground/45",
								children: "Payment Status"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `text-xs font-semibold mt-0.5 ${inv.paymentStatus === "Paid" ? "text-emerald-400" : "text-amber-400 animate-pulse"}`,
								children: inv.paymentStatus === "Paid" ? "Completed" : "Pending Action"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [
								inv.status === "Published" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: `/invitations/${inv._id}`,
									className: "p-2.5 rounded-full bg-white/5 border border-white/10 text-foreground/75 hover:text-gold hover:border-gold/50 transition",
									title: "View Live Webpage",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 13 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: `/create`,
									search: { id: inv._id },
									className: "p-2.5 rounded-full bg-white/5 border border-white/10 text-foreground/75 hover:text-gold hover:border-gold/50 transition",
									title: "Edit Campaign",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pen, { size: 13 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: (e) => handleDelete(inv._id, e),
									className: "p-2.5 rounded-full bg-white/5 border border-white/10 text-foreground/75 hover:text-rose-400 hover:border-rose-400/50 transition",
									title: "Delete Campaign",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 13 })
								})
							]
						})]
					})]
				}, inv._id))
			})
		]
	}) });
}
//#endregion
export { MyInvitations as component };
