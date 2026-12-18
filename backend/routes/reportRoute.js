const express = require("express");
const router = express.Router();
const { upload,validateMagicBytes, assignDocumentId} = require("../middleware/uploadMiddleware");
const { uploadReport } = require("../controllers/reportController");

router.post("/upload", upload.single("document"), assignDocumentId, validateMagicBytes, uploadReport);

module.exports = router;    