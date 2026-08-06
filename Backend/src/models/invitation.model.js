const mongoose = require("mongoose");

const invitationSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    templateId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Template",
        required: true
    },

    occasion: {
        type: String,
        required: true
    },

    eventDetails: {
        type: mongoose.Schema.Types.Mixed,
    },

    images: [
        {
            url: String,
            publicId: String
        }
    ],

    music: {
        url: String,
        publicId: String,
        title: String
    },

    status: {
        type: String,
        enum: ["Draft", "Published"],
        default: "Draft"
    },

    paymentStatus: {
        type: String,
        enum: ["Pending", "Paid"],
        default: "Pending"
    },

    deployedUrl: {
        type: String,
        default: ""
    }

}, {
    timestamps: true
})

const invitation = mongoose.model("Invitation", invitationSchema)

module.exports = invitation