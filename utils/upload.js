import multer from "multer";
import path from "path";

// Ensure upload folder exists
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, "uploads/images/");  // save to /uploads/images
  },
  filename(req, file, cb) {
    if (!file || !file.originalname) {
      return cb(new Error("❌ No file uploaded"));
    }
    const ext = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${Date.now()}${ext}`);
  },
});

// Only allow images
function checkFileType(file, cb) {
  const filetypes = /jpg|jpeg|png/;
  const extname = filetypes.test(path.extname(file.originalname || "").toLowerCase());
  const mimetype = filetypes.test(file.mimetype);

  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb("❌ Images only!");
  }
}

const upload = multer({
  storage,
  fileFilter: function (req, file, cb) {
    checkFileType(file, cb);
  },
});

export default upload;
