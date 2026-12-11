const express = require("express");
const router = express.Router();
const { upload,validateMagicBytes} = require("../middleware/uploadMiddleware");
const { uploadReport } = require("../controllers/reportController");

router.post("/upload", upload.single("document"), validateMagicBytes, uploadReport);

module.exports = router;