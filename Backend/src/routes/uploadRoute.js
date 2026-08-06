const express = require("express");
const upload = require("../middleware/multer");
const { uploadImage } = require("../controllers/upload.controller");
const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

router.post(
    "/image",
    authMiddleware,
    upload.single("image"),
    uploadImage
);

module.exports = router;