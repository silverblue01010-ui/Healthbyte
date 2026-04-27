import multer from "multer";
import ImageKit from "imagekit";



 const imagekit = new ImageKit({
        publicKey: "public_qe4gSnm+84k1TEJ2kYkjp+ZgdKA=",
        privateKey: "private_6dN4O22CqafJNyLi/xkT2B5VHKQ=",
        urlEndpoint: "https://ik.imagekit.io/sbwqcnhc3/",
      });

// 🔹 Multer setup (memory storage)
const storage = multer.memoryStorage();

export const uploadImage = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
}).single("image");

// 🔹 Combined middleware (multer + imagekit)
export const imageUploadMiddleware = async (req, res, next) => {
  try {
    // Step 1: handle file upload
    uploadImage(req, res, async (err) => {
      if (err) {
        return res.status(400).json({ message: err.message });
      }

      // Step 2: if no file, continue
      if (!req.file) {
        return next();
      }

      // Step 3: ImageKit instance (INLINE config)
     
      // Step 4: Upload to ImageKit
      const result = await imagekit.upload({
        file: req.file.buffer,
        fileName: `${Date.now()}-${req.file.originalname}`,
        folder: "/products",
      });

      // Step 5: attach to request
      req.imageUrl = result.url;
      req.imageFileId = result.fileId;

      next();
    });
  } catch (error) {
    console.error("Upload Error:", error);
    res.status(500).json({ message: "Image upload failed" });
  }
};