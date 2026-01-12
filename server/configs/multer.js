// multer.js
import multer from "multer";

// Use memory storage for cloudinary
const storage = multer.memoryStorage();

export const upload = multer({ storage });

export default upload;
