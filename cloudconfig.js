const cloudinary = require("cloudinary").v2; // no .v2 here
const { CloudinaryStorage } = require("multer-storage-cloudinary");

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary, // the library adds .v2 itself
  params: {
    folder: "wanderlust_DEV",
    allowedformats: ["png", "jpg", "jpeg"],
  },
});

module.exports = { cloudinary, storage };