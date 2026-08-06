const Invitation = require("../models/invitation.model");
const Template = require("../models/templates.model")

async function createInvitation(req, res) {

    try {
        const data = req.body
        console.log(data)

        const template = await Template.findById(data.templateId);

        if (!template) {
            return res.status(404).json({
                success: false,
                message: "Template not found."
            })
        };

        for (const field of template.fields) {

            if (field.required && !data.eventDetails[field.name]) {

                return res.status(400).json({
                    success: false,
                    message: `${field.label} is required`
                });

            }
        };

        const invitation = await Invitation.create({
            userId: req.user._id,
            templateId: data.templateId,
            occasion: data.occasion,
            eventDetails: data.eventDetails,
            images: data.images,
            music: data.music,
            status: data.status || "Draft",
            paymentStatus: data.paymentStatus || "Pending",
            deployedUrl: data.deployedUrl || ""
        });

        return res.status(201).json({
            success: true,
            message: "Invitation created successfully.",
            data: invitation
        })

    } catch (err) {
        console.log("err:::", err)
        return res.status(500).json({
            success: false,
            message: "Internal Server Error."
        })
    }
};

async function getInvitations(req, res) {

    try {
        const invitations = await Invitation.find({
            userId: req.user._id
        });

        return res.status(200).json({
            success: true,
            message: "Invitations fetched successfully.",
            data: invitations
        })
    } catch (err) {

        console.log("err:::", err)
        return res.status(500).json({
            success: false,
            message: "Internal server error."
        })
    }
};

async function updateInvitation(req, res) {

    const id = req.params.id
    const data = req.body
    try {
        const invitation = await Invitation.findById(id)

        if (!invitation) {
            return res.status(404).json({
                success: false,
                message: "Invitation not found"
            })
        }

        const template = await Template.findById(invitation.templateId)

        if (!template) {
            return res.status(404).json({
                success: false,
                message: "Template doesn't exist"
            })
        }

        if (req.user._id.toString() != invitation.userId.toString()) {
            return res.status(403).json({
                success: true,
                message: "you are forbidden to chnage the data"
            })
        }

        for (const field of template.fields) {
            if (
                field.required &&
                !data.eventDetails?.[field.name]
            ) {
                return res.status(400).json({
                    success: false,
                    message: `${field.label} is required`
                });
            }
        }

        // 5. Update editable fields
        invitation.eventDetails = data.eventDetails;
        invitation.images = data.images;
        invitation.music = data.music;
        if (data.status) invitation.status = data.status;
        if (data.paymentStatus) invitation.paymentStatus = data.paymentStatus;
        if (data.deployedUrl !== undefined) invitation.deployedUrl = data.deployedUrl;

        await invitation.save();

        // 6. Return updated invitation
        return res.status(200).json({
            success: true,
            message: "Invitation updated successfully.",
            data: invitation
        });
    } catch (err) {
        console.log("Err:::", err)
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
};

async function deleteInvitation(req, res) {

    const id = req.params.id
    try {
        const invitation = await Invitation.findById(id)

        if (!invitation) {
            return res.status(404).json({
                success: false,
                message: "Invitation not found"
            })
        };

        if (req.user._id.toString() != invitation.userId.toString()) {
            return res.status(403).json({
                success: false,
                message: "Forbidden",
            })
        }

        await invitation.deleteOne()

        return res.status(201).json({
            success: true,
            message: "Invitation deleted"
        })
    } catch (err) {
        console.log("Err:::", err)
    }
}

async function paymentStatus(req, res) {

    const id = req.params.id;
    const data = req.body

    try {

        const invitation = await Invitation.findById(id);

        if (!invitation) {
            return res.status(404).json({
                success: false,
                message: "Invitation not found"
            })
        };

        if (req.user._id.toString() != invitation.userId.toString()) {
            return res.status(403).json({
                success: false,
                message: "Forbidden",
            })
        };

        invitation.paymentStatus = data.paymentStatus;
        invitation.status = data.status;
        invitation.deployedUrl = data.deployedUrl
        await invitation.save();

        return res.status(201).json({
            success: true,
            message: "Payment status updated successfully",
            data: invitation
        })
    } catch (err) {
        console.log("Err:::", err)
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
}
module.exports = { createInvitation, getInvitations, updateInvitation, deleteInvitation, paymentStatus };