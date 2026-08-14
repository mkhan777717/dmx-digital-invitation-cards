import { i as template_wedding_default, n as template_birthday_default, r as template_corporate_default, t as template_baby_default } from "./template-baby-CosdeNUk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/template.service-DsvisKAc.js
var MOCK_TEMPLATES = [
	{
		_id: "tpl_royal_wedding",
		title: "Royal Wedding",
		category: "Wedding",
		previewImage: "/assets/template-royal-wedding-D6stLQCF.png",
		price: "$39",
		templateCode: "royal-wedding",
		fields: [
			{
				name: "brideName",
				label: "Bride's Name",
				type: "text",
				required: true,
				placeholder: "e.g., Elena Sophia"
			},
			{
				name: "groomName",
				label: "Groom's Name",
				type: "text",
				required: true,
				placeholder: "e.g., Julien Vance"
			},
			{
				name: "date",
				label: "Wedding Date",
				type: "date",
				required: true
			},
			{
				name: "time",
				label: "Ceremony Time",
				type: "text",
				required: true,
				placeholder: "e.g., 5:00 PM onwards"
			},
			{
				name: "venue",
				label: "Venue Name & Address",
				type: "text",
				required: true,
				placeholder: "e.g., The Grand Palace, Lake Como"
			},
			{
				name: "mapsUrl",
				label: "Google Maps Location URL",
				type: "url",
				required: false,
				placeholder: "e.g., https://maps.google.com/..."
			},
			{
				name: "quote",
				label: "Love Quote / Blessing",
				type: "textarea",
				required: false,
				placeholder: "e.g., Love is patient, love is kind..."
			},
			{
				name: "dressCode",
				label: "Dress Code",
				type: "text",
				required: false,
				placeholder: "e.g., Black Tie & Royal Gold"
			},
			{
				name: "rsvpDeadline",
				label: "RSVP Deadline Date",
				type: "date",
				required: false
			}
		]
	},
	{
		_id: "tpl_wedding_aurelia",
		title: "Aurelia Noir",
		category: "Wedding",
		previewImage: template_wedding_default,
		price: "$29",
		templateCode: "wedding_aurelia",
		fields: [
			{
				name: "brideName",
				label: "Bride's Name",
				type: "text",
				required: true,
				placeholder: "e.g., Alma Sophia"
			},
			{
				name: "groomName",
				label: "Groom's Name",
				type: "text",
				required: true,
				placeholder: "e.g., Julien Vance"
			},
			{
				name: "date",
				label: "Event Date",
				type: "date",
				required: true
			},
			{
				name: "time",
				label: "Event Time",
				type: "text",
				required: true,
				placeholder: "e.g., 5:00 PM onwards"
			},
			{
				name: "venue",
				label: "Venue Name & Address",
				type: "text",
				required: true,
				placeholder: "e.g., Villa Bellini, Lake Como"
			},
			{
				name: "mapsUrl",
				label: "Google Maps Location URL",
				type: "text",
				required: false,
				placeholder: "e.g., https://maps.google.com/..."
			},
			{
				name: "quote",
				label: "Love Quote / Welcome Message",
				type: "textarea",
				required: false,
				placeholder: "e.g., Two hearts, one journey..."
			},
			{
				name: "rsvpDeadline",
				label: "RSVP Deadline Date",
				type: "date",
				required: false
			}
		]
	},
	{
		_id: "tpl_birthday_deco",
		title: "Golden Deco",
		category: "Birthday",
		previewImage: template_birthday_default,
		price: "$19",
		templateCode: "birthday_deco",
		fields: [
			{
				name: "celebrantName",
				label: "Celebrant Name",
				type: "text",
				required: true,
				placeholder: "e.g., Alexander"
			},
			{
				name: "age",
				label: "Age Being Celebrated",
				type: "number",
				required: true,
				placeholder: "e.g., 30"
			},
			{
				name: "date",
				label: "Party Date",
				type: "date",
				required: true
			},
			{
				name: "time",
				label: "Party Time",
				type: "text",
				required: true,
				placeholder: "e.g., 7:00 PM till late"
			},
			{
				name: "venue",
				label: "Venue Name & Address",
				type: "text",
				required: true,
				placeholder: "e.g., The Onyx Lounge, NYC"
			},
			{
				name: "dressCode",
				label: "Dress Code",
				type: "text",
				required: false,
				placeholder: "e.g., Black Tie & Gold Accents"
			},
			{
				name: "quote",
				label: "Invitation Quote",
				type: "text",
				required: false,
				placeholder: "e.g., Cheers to another fabulous year!"
			}
		]
	},
	{
		_id: "tpl_corporate_gala",
		title: "Onyx Gala",
		category: "Corporate Events",
		previewImage: template_corporate_default,
		price: "$34",
		templateCode: "corporate_gala",
		fields: [
			{
				name: "companyName",
				label: "Company/Host Name",
				type: "text",
				required: true,
				placeholder: "e.g., Aurelia Enterprises"
			},
			{
				name: "eventTitle",
				label: "Event Title",
				type: "text",
				required: true,
				placeholder: "e.g., Annual Excellence Awards Gala"
			},
			{
				name: "date",
				label: "Event Date",
				type: "date",
				required: true
			},
			{
				name: "time",
				label: "Event Time",
				type: "text",
				required: true,
				placeholder: "e.g., 6:30 PM Reception"
			},
			{
				name: "venue",
				label: "Venue Name & Address",
				type: "text",
				required: true,
				placeholder: "e.g., The Plaza Hotel Grand Ballroom"
			},
			{
				name: "speakerName",
				label: "Keynote Speaker (Optional)",
				type: "text",
				required: false,
				placeholder: "e.g., Dr. Elena Rostova"
			},
			{
				name: "agenda",
				label: "Event Agenda Summary",
				type: "textarea",
				required: false,
				placeholder: "e.g., 7:00 PM Awards, 9:00 PM Dinner..."
			}
		]
	},
	{
		_id: "tpl_baby_botanica",
		title: "Blush Botanica",
		category: "Baby Shower",
		previewImage: template_baby_default,
		price: "$22",
		templateCode: "baby_botanica",
		fields: [
			{
				name: "motherName",
				label: "Mother's Name",
				type: "text",
				required: true,
				placeholder: "e.g., Beatrice Smith"
			},
			{
				name: "date",
				label: "Event Date",
				type: "date",
				required: true
			},
			{
				name: "time",
				label: "Event Time",
				type: "text",
				required: true,
				placeholder: "e.g., 2:00 PM - 5:00 PM"
			},
			{
				name: "venue",
				label: "Venue Name & Address",
				type: "text",
				required: true,
				placeholder: "e.g., The Botanical Gardens Cafe"
			},
			{
				name: "registryUrl",
				label: "Gift Registry URL (Optional)",
				type: "text",
				required: false,
				placeholder: "e.g., https://babylist.com/..."
			},
			{
				name: "quote",
				label: "Welcome Note",
				type: "text",
				required: false,
				placeholder: "e.g., A little flower is on the way..."
			}
		]
	}
];
var templateService = {
	async getTemplates() {
		return new Promise((resolve) => {
			setTimeout(() => {
				resolve(MOCK_TEMPLATES);
			}, 300);
		});
	},
	async getTemplateById(id) {
		return new Promise((resolve, reject) => {
			setTimeout(() => {
				const tpl = MOCK_TEMPLATES.find((t) => t._id === id);
				if (tpl) resolve(tpl);
				else reject(/* @__PURE__ */ new Error("Template not found"));
			}, 200);
		});
	}
};
//#endregion
export { templateService as t };
