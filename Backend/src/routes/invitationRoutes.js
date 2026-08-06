let express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth.middleware");
const { createInvitation, getInvitations, updateInvitation, deleteInvitation, paymentStatus } = require("../controllers/invitation.controller")

// Invitation Routes.
router.post("/invitation", authMiddleware, createInvitation);
router.get("/invitation", authMiddleware, getInvitations);
// router.get("/invitation/:id",authMiddleware,);
router.put("/invitation/:id", authMiddleware, updateInvitation);
router.delete("/invitation/:id", authMiddleware, deleteInvitation);
router.put("/invitation/:id/payment", authMiddleware, paymentStatus);

module.exports = router