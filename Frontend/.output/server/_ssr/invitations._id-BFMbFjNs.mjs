import { o as __toESM } from "../_runtime.mjs";
import { n as AnimatePresence, t as motion } from "../_libs/framer-motion.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as X } from "../_libs/lucide-react.mjs";
import { t as templateService } from "./template.service-DsvisKAc.mjs";
import { t as invitationService } from "./invitation.service-Df8xh253.mjs";
import { n as templateRegistry, t as RoyalWeddingTemplate } from "./templateRegistry-DIXQHOW7.mjs";
import { t as Route } from "./invitations._id-GlzZl22A.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/invitations._id-BFMbFjNs.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Modal({ isOpen, onClose, title, children }) {
	(0, import_react.useEffect)(() => {
		if (isOpen) document.body.style.overflow = "hidden";
		else document.body.style.overflow = "unset";
		return () => {
			document.body.style.overflow = "unset";
		};
	}, [isOpen]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			initial: { opacity: 0 },
			animate: { opacity: 1 },
			exit: { opacity: 0 },
			onClick: onClose,
			className: "fixed inset-0 bg-[#0B0B12]/80 backdrop-blur-md"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: {
				opacity: 0,
				scale: .95,
				y: 15
			},
			animate: {
				opacity: 1,
				scale: 1,
				y: 0
			},
			exit: {
				opacity: 0,
				scale: .95,
				y: 15
			},
			transition: {
				duration: .4,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			className: "relative w-full max-w-lg glass-strong rounded-[2.5rem] p-8 border border-gold/30 shadow-2xl z-10 max-h-[90vh] overflow-y-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between border-b border-white/5 pb-4 mb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-xl text-gold-gradient font-medium",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onClose,
					className: "text-foreground/50 hover:text-gold transition-colors p-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 18 })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-sm text-foreground/80 leading-relaxed",
				children
			})]
		})]
	}) });
}
function LoadingSkeleton({ type = "text", className = "" }) {
	const typeClasses = {
		text: "h-4 w-3/4 rounded bg-white/[0.04] relative overflow-hidden",
		card: "h-48 w-full rounded-[2rem] bg-white/[0.03] border border-white/5 relative overflow-hidden",
		avatar: "h-12 w-12 rounded-full bg-white/[0.04] relative overflow-hidden",
		image: "h-64 w-full rounded-[2rem] bg-white/[0.03] border border-white/5 relative overflow-hidden"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `animate-pulse ${typeClasses[type] || typeClasses.text} ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-gold/10 to-transparent animate-shimmer",
			style: {
				animationName: "shimmer",
				animationDuration: "2s",
				animationIterationCount: "infinite"
			}
		})
	});
}
function LiveInvitation() {
	const { id } = Route.useParams();
	const [invitation, setInvitation] = (0, import_react.useState)(null);
	const [template, setTemplate] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [notFound, setNotFound] = (0, import_react.useState)(false);
	const [isRsvpOpen, setIsRsvpOpen] = (0, import_react.useState)(false);
	const [guestName, setGuestName] = (0, import_react.useState)("");
	const [attendance, setAttendance] = (0, import_react.useState)("yes");
	const [guestCount, setGuestCount] = (0, import_react.useState)(1);
	const [rsvpSubmitted, setRsvpSubmitted] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		async function loadInvite() {
			try {
				const invite = await invitationService.getInvitationById(id);
				setInvitation(invite);
				const tpl = (await templateService.getTemplates()).find((t) => t._id === invite.templateId);
				setTemplate(tpl);
			} catch (err) {
				console.error("Error loading invitation page", err);
				setNotFound(true);
			} finally {
				setLoading(false);
			}
		}
		loadInvite();
	}, [id]);
	const handleRsvpSubmit = (e) => {
		e.preventDefault();
		setRsvpSubmitted(true);
	};
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-[#0d0d12]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "text-center space-y-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingSkeleton, {
				type: "avatar",
				className: "mx-auto"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingSkeleton, {
				type: "text",
				className: "mx-auto w-48"
			})]
		})
	});
	if (notFound || !invitation) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-[#0d0d12] px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center space-y-6 glass p-10 border border-gold/20 rounded-[2.5rem]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-5xl",
					children: "✉️"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl text-foreground",
					children: "Invitation Not Found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-foreground/50 leading-relaxed font-serif italic",
					children: "The private invitation URL you followed may have expired or been deactivated by the host studio."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "btn-gold btn-gold-hover !py-2.5 !px-6 text-xs uppercase tracking-widest inline-block",
					children: "Create Your Own"
				})
			]
		})
	});
	const { eventDetails, images, music } = invitation;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(templateRegistry[template?.templateCode] || RoyalWeddingTemplate, {
			eventDetails,
			images,
			music,
			onRsvpClick: () => setIsRsvpOpen(true)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
			isOpen: isRsvpOpen,
			onClose: () => setIsRsvpOpen(false),
			title: "Confirm Attendance",
			children: rsvpSubmitted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "text-center space-y-4 py-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-4xl block",
						children: "🥂"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "font-display text-xl text-emerald-400",
						children: "RSVP Registered"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-foreground/70 leading-relaxed max-w-sm mx-auto font-serif italic",
						children: "Thank you. Your response has been successfully logged with the host studio. We look forward to celebrating together."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setRsvpSubmitted(false),
						className: "text-[10px] uppercase tracking-widest text-gold font-semibold hover:underline block mx-auto pt-2",
						children: "Modify Response"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleRsvpSubmit,
				className: "space-y-6 py-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-[10px] uppercase tracking-widest text-[#F8F6F2]/60 font-semibold",
							children: "Full Name"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							required: true,
							value: guestName,
							onChange: (e) => setGuestName(e.target.value),
							placeholder: "Enter guest name...",
							className: "w-full rounded-2xl border border-white/10 bg-[#16161c] px-4 py-3 text-xs text-foreground placeholder:text-foreground/35 outline-none focus:border-gold/50 transition-colors"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[10px] uppercase tracking-widest text-[#F8F6F2]/60 font-semibold",
								children: "Attendance"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: attendance,
								onChange: (e) => setAttendance(e.target.value),
								className: "w-full rounded-2xl border border-white/10 bg-[#16161c] px-4 py-3 text-xs text-foreground outline-none focus:border-gold/50 cursor-pointer transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "yes",
									children: "Will Attend"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "no",
									children: "Cannot Attend"
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-[10px] uppercase tracking-widest text-[#F8F6F2]/60 font-semibold",
								children: "Guests Count"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: guestCount,
								onChange: (e) => setGuestCount(Number(e.target.value)),
								disabled: attendance === "no",
								className: "w-full rounded-2xl border border-white/10 bg-[#16161c] px-4 py-3 text-xs text-foreground outline-none focus:border-gold/50 cursor-pointer disabled:opacity-40 transition-colors",
								children: [
									1,
									2,
									3,
									4,
									5
								].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: n,
									children: [
										n,
										" ",
										n === 1 ? "Guest" : "Guests"
									]
								}, n))
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "btn-gold btn-gold-hover w-full py-3.5 text-xs uppercase tracking-widest font-semibold cursor-pointer",
						children: "Submit Response"
					})
				]
			})
		})]
	});
}
//#endregion
export { LiveInvitation as component };
