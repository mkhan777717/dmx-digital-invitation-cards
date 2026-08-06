const cloudinary = require("../config/cloudinary");
const streamifier = require("streamifier");

async function uploadImage(req, res) {
    try {

        // Check if file exists
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "No image uploaded."
            });
        }

        // Upload image to Cloudinary
        const result = await new Promise((resolve, reject) => {

            const uploadStream = cloudinary.uploader.upload_stream(
                {
                    folder: "premier-invites"
                },
                (error, result) => {

                    if (error) {
                        return reject(error);
                    }

                    resolve(result);
                }
            );

            streamifier
                .createReadStream(req.file.buffer)
                .pipe(uploadStream);

        });

        return res.status(200).json({
            success: true,
            message: "Image uploaded successfully.",
            image: {
                url: result.secure_url,
                publicId: result.public_id
            }
        });

    } catch (err) {

        console.log("Err:::", err);

        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });

    }
}

module.exports = { uploadImage };