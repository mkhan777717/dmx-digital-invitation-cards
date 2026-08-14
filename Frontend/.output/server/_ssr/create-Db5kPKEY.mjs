import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { _ as useNavigate, g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { D as Copy, I as ArrowRight, L as ArrowLeft, M as CircleCheckBig, P as Check, f as Play, g as Music, k as CloudUpload, m as Pause, x as Lock } from "../_libs/lucide-react.mjs";
import { t as Route } from "./create-BGKx-Orz.mjs";
import { t as DashboardLayout } from "./DashboardLayout-CeyBbbuq.mjs";
import { t as templateService } from "./template.service-DsvisKAc.mjs";
import { t as invitationService } from "./invitation.service-Df8xh253.mjs";
import { n as templateRegistry } from "./templateRegistry-DIXQHOW7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/create-Db5kPKEY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CreateWizard() {
	const navigate = useNavigate();
	const { templateId: initialTemplateId, id: editId } = Route.useSearch();
	const [currentStep, setCurrentStep] = (0, import_react.useState)(1);
	const [occasion, setOccasion] = (0, import_react.useState)("");
	const [selectedTemplate, setSelectedTemplate] = (0, import_react.useState)(null);
	const [templates, setTemplates] = (0, import_react.useState)([]);
	const [formValues, setFormValues] = (0, import_react.useState)({});
	const [uploadedImages, setUploadedImages] = (0, import_react.useState)([]);
	const [uploadProgress, setUploadProgress] = (0, import_react.useState)(null);
	const [musicOption, setMusicOption] = (0, import_react.useState)(null);
	const [isPlayingAudio, setIsPlayingAudio] = (0, import_react.useState)(false);
	const [audioObj, setAudioObj] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [paymentModalOpen, setPaymentModalOpen] = (0, import_react.useState)(false);
	const [paymentProcessing, setPaymentProcessing] = (0, import_react.useState)(false);
	const [publishedInvite, setPublishedInvite] = (0, import_react.useState)(null);
	const [copiedLink, setCopiedLink] = (0, import_react.useState)(false);
	const occasions = [
		{
			name: "Wedding",
			icon: "💍",
			desc: "Couture wedding suites"
		},
		{
			name: "Birthday",
			icon: "🎂",
			desc: "Golden celebration sets"
		},
		{
			name: "Corporate Events",
			icon: "🏛️",
			desc: "Gala & award evenings"
		},
		{
			name: "Baby Shower",
			icon: "🍼",
			desc: "Blush botanica themes"
		},
		{
			name: "Custom Events",
			icon: "✨",
			desc: "Bespoke designer cards"
		}
	];
	const ambientTracks = [
		{
			name: "Royal Harp & Strings Theme",
			url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
		},
		{
			name: "Soft Golden Piano Vibe",
			url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
		},
		{
			name: "Smooth Acoustic Garden Duo",
			url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
		}
	];
	(0, import_react.useEffect)(() => {
		async function initWizard() {
			try {
				const tpls = await templateService.getTemplates();
				setTemplates(tpls);
				if (editId) {
					const invite = await invitationService.getInvitationById(editId);
					const tpl = tpls.find((t) => t._id === invite.templateId);
					setSelectedTemplate(tpl);
					setOccasion(tpl.category);
					setFormValues(invite.eventDetails);
					setUploadedImages(invite.images);
					setMusicOption(invite.music);
					setCurrentStep(3);
				} else if (initialTemplateId) {
					const tpl = tpls.find((t) => t._id === initialTemplateId);
					setSelectedTemplate(tpl);
					setOccasion(tpl.category);
					setCurrentStep(3);
				}
			} catch (err) {
				console.error("Error initializing wizard", err);
			} finally {
				setLoading(false);
			}
		}
		initWizard();
	}, [initialTemplateId, editId]);
	const togglePlayAudio = (track) => {
		if (audioObj) {
			audioObj.pause();
			if (isPlayingAudio && musicOption?.name === track.name) {
				setIsPlayingAudio(false);
				return;
			}
		}
		const audio = new Audio(track.url);
		audio.play();
		setAudioObj(audio);
		setIsPlayingAudio(true);
		setMusicOption(track);
		audio.onended = () => {
			setIsPlayingAudio(false);
		};
	};
	(0, import_react.useEffect)(() => {
		return () => {
			if (audioObj) audioObj.pause();
		};
	}, [audioObj]);
	const handleSelectOccasion = (occName) => {
		setOccasion(occName);
		setCurrentStep(2);
	};
	const handleSelectTemplate = (tpl) => {
		setSelectedTemplate(tpl);
		const initialForm = {};
		tpl.fields.forEach((f) => {
			initialForm[f.name] = "";
		});
		setFormValues(initialForm);
		setCurrentStep(3);
	};
	const handleInputChange = (fieldName, val) => {
		setFormValues((prev) => ({
			...prev,
			[fieldName]: val
		}));
	};
	const handleImageUpload = (e) => {
		const files = e.target.files;
		if (!files || files.length === 0) return;
		setUploadProgress(10);
		const interval = setInterval(() => {
			setUploadProgress((prev) => {
				if (prev >= 100) {
					clearInterval(interval);
					setUploadProgress(null);
					const newImages = [...uploadedImages];
					newImages.push("https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=400");
					setUploadedImages(newImages);
					return null;
				}
				return prev + 30;
			});
		}, 300);
	};
	const handleSaveDraft = async () => {
		setSaving(true);
		try {
			if (editId) await invitationService.updateInvitation(editId, {
				eventDetails: formValues,
				images: uploadedImages,
				music: musicOption
			});
			else await invitationService.createInvitation(selectedTemplate._id, formValues, uploadedImages, musicOption);
			navigate({ to: "/dashboard" });
		} catch (err) {
			alert("Failed to save campaign draft.");
		} finally {
			setSaving(false);
		}
	};
	const handleProcessPayment = async () => {
		setPaymentProcessing(true);
		try {
			let activeId = editId;
			if (!activeId) activeId = (await invitationService.createInvitation(selectedTemplate._id, formValues, uploadedImages, musicOption))._id;
			else await invitationService.updateInvitation(editId, {
				eventDetails: formValues,
				images: uploadedImages,
				music: musicOption
			});
			const published = await invitationService.processPayment(activeId);
			setPublishedInvite(published);
			setPaymentModalOpen(false);
			setCurrentStep(7);
		} catch (err) {
			alert("Payment processing encountered an issue.");
		} finally {
			setPaymentProcessing(false);
		}
	};
	const copyShareLink = () => {
		const fullUrl = window.location.origin + publishedInvite.deployedUrl;
		navigator.clipboard.writeText(fullUrl);
		setCopiedLink(true);
		setTimeout(() => setCopiedLink(false), 2e3);
	};
	const currentTpl = selectedTemplate;
	const isFormValid = currentTpl?.fields.every((f) => !f.required || formValues[f.name] && formValues[f.name].trim() !== "");
	const steps = [
		{
			n: 1,
			l: "Occasion"
		},
		{
			n: 2,
			l: "Template"
		},
		{
			n: 3,
			l: "Event details"
		},
		{
			n: 4,
			l: "Gallery"
		},
		{
			n: 5,
			l: "Soundtrack"
		},
		{
			n: 6,
			l: "Review & Preview"
		}
	];
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex justify-center items-center py-20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" })
	}) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardLayout, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8 animate-reveal-up relative",
		children: [
			currentStep <= 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-b border-white/5 pb-8 space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									if (currentStep > 1) setCurrentStep(currentStep - 1);
									else navigate({ to: "/dashboard" });
								},
								className: "rounded-full border border-white/10 p-2 text-foreground/70 hover:border-gold hover:text-foreground transition bg-white/5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 16 })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-2xl",
								children: editId ? "Edit Campaign" : "New Invitation"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: handleSaveDraft,
								disabled: saving || !currentTpl,
								className: "rounded-full border border-white/10 px-5 py-2 text-xs uppercase tracking-widest text-foreground/80 hover:border-white/30 hover:bg-white/5 transition",
								children: "Save Draft"
							}), currentStep === 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setPaymentModalOpen(true),
								className: "btn-gold btn-gold-hover !py-2.5 !px-6 text-xs uppercase tracking-widest gap-1.5 shadow-md",
								children: "Publish Invitation"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "hidden grid-cols-6 gap-3 md:grid",
						children: steps.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-1.5 rounded-full transition-colors duration-500 ${currentStep >= s.n ? "bg-gold" : "bg-white/5"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `text-[10px] uppercase tracking-widest transition-colors ${currentStep === s.n ? "text-gold font-medium" : "text-foreground/40"}`,
								children: s.l
							})]
						}, s.n))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between items-center md:hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs uppercase tracking-widest text-gold font-semibold",
							children: [
								"Step ",
								currentStep,
								" of 6: ",
								steps[currentStep - 1].l
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-foreground/40",
							children: [Math.round(currentStep / 6 * 100), "% Complete"]
						})]
					})
				]
			}),
			currentStep === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6 max-w-3xl mx-auto py-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-3xl text-center text-foreground",
						children: [
							"What is the ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
								className: "text-gold-gradient not-italic",
								children: "occasion"
							}),
							"?"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-foreground/60 text-center max-w-md mx-auto",
						children: "Different templates offer uniquely tailored schemas and editorial scripts."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 gap-4 sm:grid-cols-2 mt-8",
						children: occasions.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => handleSelectOccasion(o.name),
							className: `flex items-center justify-between rounded-3xl glass gradient-border p-6 text-left hover:border-gold/40 hover:-translate-y-1 transition duration-300 group ${occasion === o.name ? "border-gold/60 bg-gold/5" : ""}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-3xl",
									children: o.icon
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-display text-lg text-foreground group-hover:text-gold transition",
									children: o.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-foreground/50 mt-1",
									children: o.desc
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
								size: 16,
								className: "text-gold/50 group-hover:text-gold group-hover:translate-x-1 transition"
							})]
						}, o.name))
					})
				]
			}),
			currentStep === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6 py-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-3xl text-center text-foreground",
						children: ["Choose your ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
							className: "text-gold-gradient not-italic",
							children: "luxury layout"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-foreground/60 text-center max-w-md mx-auto",
						children: [
							"Our art-directed library for ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gold font-medium",
								children: occasion
							}),
							"."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-8",
						children: templates.filter((t) => t.category === occasion).map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							onClick: () => handleSelectTemplate(t),
							className: "group relative cursor-pointer overflow-hidden rounded-3xl glass hover:border-gold/30 transition-all duration-300",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "aspect-[4/5] bg-noir/20 overflow-hidden relative",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: t.previewImage,
										alt: "",
										className: "h-full w-full object-cover"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-noir via-transparent to-transparent" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute inset-0 flex flex-col justify-end p-6",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] uppercase tracking-widest text-gold font-semibold",
											children: t.price
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "font-display text-xl text-foreground mt-1",
											children: t.title
										})]
									})
								]
							})
						}, t._id))
					})
				]
			}),
			currentStep === 3 && currentTpl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr] max-w-5xl mx-auto py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "rounded-full bg-gold/10 border border-gold/25 px-3 py-1 text-[9px] uppercase tracking-widest text-gold font-semibold",
								children: [
									currentTpl.category,
									" · ",
									currentTpl.title
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-3xl text-foreground mt-4",
								children: "Personalize Details"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-foreground/50 mt-1",
								children: "Fill in details dynamically populated from the selected couture design sheet."
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "glass gradient-border rounded-3xl p-6 sm:p-8 space-y-5",
							children: currentTpl.fields.map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block text-xs uppercase tracking-widest text-foreground/60 font-medium",
									children: [
										field.label,
										" ",
										field.required && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-gold",
											children: "*"
										})
									]
								}), field.type === "textarea" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									required: field.required,
									value: formValues[field.name] || "",
									onChange: (e) => handleInputChange(field.name, e.target.value),
									placeholder: field.placeholder || `Enter ${field.label}...`,
									className: "w-full h-24 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-foreground/25 outline-none focus:border-gold/50 focus:bg-white/10 transition resize-none"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: field.type,
									required: field.required,
									value: formValues[field.name] || "",
									onChange: (e) => handleInputChange(field.name, e.target.value),
									placeholder: field.placeholder || `Enter ${field.label}...`,
									className: "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-foreground/25 outline-none focus:border-gold/50 focus:bg-white/10 transition"
								})]
							}, field.name))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setCurrentStep(2),
								className: "rounded-full border border-white/10 px-5 py-2 text-xs uppercase tracking-widest text-foreground/80 hover:bg-white/5",
								children: "Back"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setCurrentStep(4),
								disabled: !isFormValid,
								className: "btn-gold btn-gold-hover !py-2.5 !px-6 text-xs uppercase tracking-widest gap-2 flex-1",
								children: ["Continue to Gallery", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 13 })]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden lg:block",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sticky top-6 rounded-[2.5rem] border border-white/10 bg-[#121218] p-6 shadow-2xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-xs uppercase tracking-widest text-foreground/50 mb-4 text-center",
							children: "Live details binding"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "aspect-[3/4] rounded-3xl bg-noir border border-gold/20 overflow-hidden overflow-y-auto relative",
							children: (() => {
								const TemplateComponent = templateRegistry[currentTpl.templateCode];
								if (TemplateComponent) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "transform scale-[0.45] origin-top-left w-[222%]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TemplateComponent, {
										eventDetails: formValues,
										images: uploadedImages,
										music: musicOption
									})
								});
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col items-center justify-center p-6 text-center text-foreground min-h-full bg-royal-deep relative",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-4 border border-gold/10 pointer-events-none" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px] uppercase tracking-[0.3em] text-gold font-medium",
											children: "SAVE THE DATE"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px w-12 bg-gold/30 my-4" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-4",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "font-display text-3xl leading-snug",
													children: formValues.celebrantName || formValues.eventTitle || formValues.brideName || "Special Event"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-xs text-gold/80 mt-6 font-semibold",
													children: [
														formValues.date || "Date",
														" · ",
														formValues.time || "Time"
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[10px] text-foreground/55 uppercase tracking-wider",
													children: formValues.venue || "Luxury Venue"
												})
											]
										})
									]
								});
							})()
						})]
					})
				})]
			}),
			currentStep === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-2xl mx-auto space-y-6 py-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl",
							children: "Design Gallery Upload"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-foreground/60 mt-2",
							children: "Add stunning high-resolution photos that guests will browse on the live invitation website."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass gradient-border rounded-3xl p-8 text-center space-y-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border border-dashed border-gold/30 rounded-2xl p-8 bg-noir/20 flex flex-col items-center justify-center cursor-pointer hover:bg-white/5 transition relative",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										multiple: true,
										accept: "image/*",
										onChange: handleImageUpload,
										className: "absolute inset-0 opacity-0 cursor-pointer"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, {
										size: 48,
										className: "text-gold/60 mb-4"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: "text-sm font-medium",
										children: "Drag & drop photo assets here"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-foreground/40 mt-1",
										children: "Supports PNG, JPG, or HEIC formats"
									})
								]
							}),
							uploadProgress !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between text-xs text-gold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Uploading images to studio..." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [uploadProgress, "%"] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-1.5 w-full bg-white/5 rounded-full overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full bg-gold transition-all duration-300",
										style: { width: `${uploadProgress}%` }
									})
								})]
							}),
							uploadedImages.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-4 border-t border-white/5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
									className: "text-xs uppercase tracking-widest text-foreground/50 text-left mb-3",
									children: [
										"Gallery Assets (",
										uploadedImages.length,
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-4 gap-4",
									children: uploadedImages.map((img, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative aspect-square rounded-xl overflow-hidden border border-white/10 bg-noir group",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: img,
											alt: "",
											className: "h-full w-full object-cover"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => {
												setUploadedImages(uploadedImages.filter((_, idx) => idx !== i));
											},
											className: "absolute inset-0 bg-noir/70 opacity-0 group-hover:opacity-100 flex items-center justify-center text-rose-400 font-semibold text-xs transition",
											children: "Remove"
										})]
									}, i))
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setCurrentStep(3),
							className: "rounded-full border border-white/10 px-5 py-2 text-xs uppercase tracking-widest text-foreground/80 hover:bg-white/5",
							children: "Back"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setCurrentStep(5),
							className: "btn-gold btn-gold-hover !py-2.5 !px-6 text-xs uppercase tracking-widest gap-2",
							children: ["Continue to Soundtrack", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 13 })]
						})]
					})
				]
			}),
			currentStep === 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-2xl mx-auto space-y-6 py-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl",
							children: "Ambient Soundtrack"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-foreground/60 mt-2",
							children: "Set the atmospheric soundscapes that auto-play when guests reveal their invitations."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass gradient-border rounded-3xl p-6 sm:p-8 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-xs uppercase tracking-widest text-foreground/50 mb-3",
								children: "Pre-selected Soundtracks"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-3",
								children: ambientTracks.map((track) => {
									const isSelected = musicOption?.name === track.name;
									const isCurrentlyPlaying = isSelected && isPlayingAudio;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										onClick: () => setMusicOption(track),
										className: `flex items-center justify-between rounded-2xl border p-4 cursor-pointer transition ${isSelected ? "border-gold bg-gold/5" : "border-white/10 hover:border-white/30 bg-white/5"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "p-2.5 rounded-full bg-gold/10 text-gold",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { size: 16 })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
												className: "text-sm font-medium text-foreground",
												children: track.name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-foreground/45 mt-0.5",
												children: "MP3 Ambient Theme"
											})] })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: (e) => {
												e.stopPropagation();
												togglePlayAudio(track);
											},
											className: `p-2.5 rounded-full border transition ${isCurrentlyPlaying ? "bg-gold text-noir border-gold" : "border-white/10 hover:border-gold/50 text-foreground/80 hover:text-gold"}`,
											children: isCurrentlyPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 14 })
										})]
									}, track.name);
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px bg-white/10 my-6" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-2xl border border-white/10 bg-white/5 p-5 text-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-foreground/50",
									children: "Custom track uploads are under development in our audio compressor."
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setCurrentStep(4),
							className: "rounded-full border border-white/10 px-5 py-2 text-xs uppercase tracking-widest text-foreground/80 hover:bg-white/5",
							children: "Back"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setCurrentStep(6),
							className: "btn-gold btn-gold-hover !py-2.5 !px-6 text-xs uppercase tracking-widest gap-2",
							children: ["Continue to Review", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 13 })]
						})]
					})
				]
			}),
			currentStep === 6 && currentTpl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6 py-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl",
							children: "Design Board Review"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-foreground/60 mt-1",
							children: "Toggle below to test responsive mobile layouts. Everything scales dynamically."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass gradient-border rounded-3xl p-6 sm:p-10 relative bg-noir/20 flex flex-col items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-full flex items-center justify-between border-b border-white/5 pb-4 mb-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs uppercase tracking-widest text-gold font-medium",
								children: "SIMULATOR MODE"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-foreground/45",
								children: ["Template Category: ", currentTpl.category]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-full max-w-sm rounded-[3rem] border-8 border-noir bg-noir aspect-[9/18] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] relative overflow-hidden flex flex-col",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute top-0 inset-x-0 h-6 bg-noir flex justify-center items-center z-20",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-24 h-4 rounded-b-xl bg-noir" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex-1 overflow-y-auto relative",
								children: [(() => {
									const TemplateComponent = templateRegistry[currentTpl.templateCode];
									if (TemplateComponent) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TemplateComponent, {
										eventDetails: formValues,
										images: uploadedImages,
										music: musicOption
									});
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "bg-royal-deep text-foreground flex flex-col p-6 items-center justify-center text-center min-h-full relative",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-4 border border-gold/15 pointer-events-none" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[10px] uppercase tracking-[0.4em] text-gold font-medium",
												children: "SAVE THE DATE"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px w-10 bg-gold/30 my-4" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-4",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
														className: "font-display text-3xl text-gold-gradient",
														children: formValues.celebrantName || formValues.eventTitle || formValues.brideName || "Bespoke Evening"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px w-8 bg-gold/20 my-4 mx-auto" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs font-semibold text-gold/80",
														children: [
															formValues.date || "2026-07-28",
															" ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
															" ",
															formValues.time || "8:00 PM"
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "text-[10px] text-foreground/50 uppercase tracking-widest leading-relaxed",
														children: formValues.venue || "The Onyx Ballroom, New York"
													})
												]
											})
										]
									});
								})(), musicOption && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute bottom-6 inset-x-6 bg-noir/50 backdrop-blur-md rounded-2xl p-2.5 border border-white/5 flex items-center justify-between text-left z-10",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "p-2 bg-gold/15 text-gold rounded-full",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, {
												size: 12,
												className: "animate-spin-slow"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[9px] text-foreground/80 font-medium truncate max-w-[150px]",
											children: musicOption.name
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[8px] text-gold uppercase tracking-widest font-semibold mr-1",
										children: "Active"
									})]
								})]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setCurrentStep(5),
							className: "rounded-full border border-white/10 px-5 py-2 text-xs uppercase tracking-widest text-foreground/80 hover:bg-white/5",
							children: "Back"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setPaymentModalOpen(true),
							className: "btn-gold btn-gold-hover !py-2.5 !px-6 text-xs uppercase tracking-widest gap-1.5",
							children: "Proceed to Payment"
						})]
					})
				]
			}),
			currentStep === 7 && publishedInvite && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-xl mx-auto py-10 space-y-8 text-center animate-reveal-up",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-20 w-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-6 shadow-[0_0_50px_-5px_rgba(16,185,129,0.3)]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheckBig, {
									size: 40,
									className: "animate-glow-pulse"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs uppercase tracking-[0.3em] text-gold",
								children: "Campaign Live"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-4xl text-foreground mt-4",
								children: "Invitation Published Successfully!"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-foreground/60 mt-3 max-w-sm",
								children: "Your luxury digital announcement is now live on the global grid. You can copy the link and distribute it to your guests."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "glass gradient-border rounded-3xl p-5 flex items-center justify-between text-left",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] uppercase tracking-widest text-foreground/45",
								children: "Unique Published Link"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-gold font-mono font-medium truncate mt-1",
								children: window.location.origin + publishedInvite.deployedUrl
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: copyShareLink,
							className: "p-3 rounded-full bg-white/5 border border-white/10 text-foreground/75 hover:text-gold hover:border-gold/50 transition shrink-0 ml-4",
							title: "Copy Link",
							children: copiedLink ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								size: 16,
								className: "text-emerald-400"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { size: 16 })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col sm:flex-row gap-3 justify-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: publishedInvite.deployedUrl,
							className: "btn-gold btn-gold-hover !py-3 !px-8 text-xs uppercase tracking-widest",
							children: "View Live Site"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/dashboard",
							className: "rounded-full border border-white/10 px-8 py-3 text-xs uppercase tracking-widest text-foreground/80 hover:bg-white/5 transition",
							children: "Return to Dashboard"
						})]
					})
				]
			}),
			paymentModalOpen && selectedTemplate && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-noir/80 backdrop-blur-md px-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md glass-strong gradient-border rounded-[2rem] p-8 shadow-2xl relative animate-reveal-up",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-2xl text-foreground mb-1",
							children: "Luxury Checkout"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-foreground/40 mb-6 uppercase tracking-wider",
							children: "Secure SSL Encrypted Gateway"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "bg-white/5 rounded-2xl p-4 border border-white/5 space-y-3 mb-6 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between text-xs text-foreground/50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Selected Motif Style" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										selectedTemplate.title,
										" (",
										selectedTemplate.category,
										")"
									] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between text-xs text-foreground/50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Hosting Service" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Unlimited Live Bandwidth" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px bg-white/10" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between font-medium",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-foreground/70",
										children: "Subtotal Price"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-gold font-display text-base",
										children: selectedTemplate.price
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: (e) => {
								e.preventDefault();
								handleProcessPayment();
							},
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[10px] uppercase tracking-widest text-foreground/60 mb-1.5",
									children: "Cardholder Name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									defaultValue: "Alexander Vance",
									className: "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-foreground outline-none focus:border-gold/50 focus:bg-white/10 transition"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block text-[10px] uppercase tracking-widest text-foreground/60 mb-1.5",
									children: "Card details"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											required: true,
											placeholder: "Card number",
											maxLength: 16,
											defaultValue: "4111222233334444",
											className: "w-2/3 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs text-foreground outline-none focus:border-gold/50 focus:bg-white/10 transition"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											required: true,
											placeholder: "MM/YY",
											maxLength: 5,
											defaultValue: "12/29",
											className: "w-1/6 rounded-xl border border-white/10 bg-white/5 px-2 py-2.5 text-xs text-center text-foreground outline-none focus:border-gold/50 focus:bg-white/10 transition"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "password",
											required: true,
											placeholder: "CVC",
											maxLength: 3,
											defaultValue: "123",
											className: "w-1/6 rounded-xl border border-white/10 bg-white/5 px-2 py-2.5 text-xs text-center text-foreground outline-none focus:border-gold/50 focus:bg-white/10 transition"
										})
									]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-3 pt-4 border-t border-white/5 mt-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setPaymentModalOpen(false),
										className: "rounded-full border border-white/10 px-5 py-2.5 text-xs uppercase tracking-widest text-foreground/80 hover:bg-white/5",
										children: "Cancel"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: paymentProcessing,
										className: "btn-gold btn-gold-hover !py-2.5 flex-1 text-xs uppercase tracking-widest gap-2",
										children: paymentProcessing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
												className: "animate-spin h-3.5 w-3.5 text-noir",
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
											}), "Encrypting..."]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { size: 12 }),
											"Settle & Settle ",
											selectedTemplate.price
										] })
									})]
								})
							]
						})
					]
				})
			})
		]
	}) });
}
//#endregion
export { CreateWizard as component };
