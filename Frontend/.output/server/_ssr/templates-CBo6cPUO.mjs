import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { _ as useNavigate, g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { N as ChevronRight, l as Search } from "../_libs/lucide-react.mjs";
import { t as DashboardLayout } from "./DashboardLayout-CeyBbbuq.mjs";
import { t as templateService } from "./template.service-DsvisKAc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/templates-CBo6cPUO.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function TemplatesGallery() {
	useNavigate();
	const [templates, setTemplates] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [search, setSearch] = (0, import_react.useState)("");
	const [categoryFilter, setCategoryFilter] = (0, import_react.useState)("All");
	(0, import_react.useEffect)(() => {
		async function loadTemplates() {
			try {
				const data = await templateService.getTemplates();
				setTemplates(data);
			} catch (err) {
				console.error("Error fetching templates", err);
			} finally {
				setLoading(false);
			}
		}
		loadTemplates();
	}, []);
	const categories = [
		"All",
		"Wedding",
		"Birthday",
		"Corporate Events",
		"Baby Shower"
	];
	const filteredTemplates = templates.filter((t) => {
		const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) || t.category.toLowerCase().includes(search.toLowerCase());
		const matchesCategory = categoryFilter === "All" || t.category === categoryFilter;
		return matchesSearch && matchesCategory;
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
						children: "Art Library"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-foreground/60",
					children: "Select an editorially art-directed design template to begin customizing your luxury announcement."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative w-full max-w-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 16 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						placeholder: "Search design styles...",
						value: search,
						onChange: (e) => setSearch(e.target.value),
						className: "w-full rounded-full border border-white/10 bg-white/5 py-2.5 pl-11 pr-5 text-xs text-foreground placeholder:text-foreground/35 outline-none transition focus:border-gold/50 focus:bg-white/10"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2.5",
				children: categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setCategoryFilter(cat),
					className: `rounded-full px-5 py-2 text-xs uppercase tracking-wider transition ${categoryFilter === cat ? "bg-gold text-noir font-medium border border-gold shadow-[0_4px_15px_-4px_rgba(212,175,55,0.4)]" : "bg-white/5 text-foreground/75 border border-white/10 hover:border-white/30 hover:bg-white/10"}`,
					children: cat
				}, cat))
			}),
			loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex justify-center items-center py-20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" })
			}) : filteredTemplates.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "glass rounded-3xl p-16 text-center border border-dashed border-white/10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-foreground/50",
					children: "No template styles match your search criteria."
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3",
				children: filteredTemplates.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "group relative flex flex-col justify-between overflow-hidden rounded-3xl glass transition-all duration-500 hover:-translate-y-1.5",
					style: { animationDelay: `${i * 100}ms` },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative aspect-[4/5] overflow-hidden bg-noir/40",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: t.previewImage,
								alt: t.title,
								className: "h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-noir via-noir/20 to-transparent opacity-95" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "absolute left-5 top-5 rounded-full glass border border-white/10 px-3.5 py-1 text-[9px] uppercase tracking-widest text-gold font-semibold",
								children: t.category
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] uppercase tracking-[0.25em] text-white/50",
										children: "Couture Layout"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-2xl text-foreground mt-1.5",
										children: t.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px bg-white/10 my-4 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-white/60 line-clamp-2 max-h-0 opacity-0 group-hover:max-h-12 group-hover:opacity-100 transition-all duration-500",
										children: "Designed with responsive countdowns, elegant typography scaling, and deep gold borders."
									})
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-t border-white/5 p-6 bg-noir/20",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-foreground/45 uppercase tracking-widest",
								children: "Pricing"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gold-gradient font-display text-lg font-semibold",
								children: t.price
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/create",
							search: { templateId: t._id },
							className: "btn-gold btn-gold-hover !py-2.5 !px-5 text-xs uppercase tracking-widest flex items-center gap-1 bg-gradient-to-r",
							children: ["Select Design", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 13 })]
						})]
					})]
				}, t._id))
			})
		]
	}) });
}
//#endregion
export { TemplatesGallery as component };
