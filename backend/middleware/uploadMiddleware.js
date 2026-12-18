const multer = require("multer");
const path = require("path");
const fs = require("fs");
const fsp = require("fs/promises");
const uploadDir = path.join(__dirname, "..", "uploads");
const { randomUUID } = require("crypto");

fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => {
        const extension = path.extname(file.originalname).toLowerCase;
        cb(null, `${req.documentId}${extension}`);
    }
});

const fileFilter = (req, file, cb) => {
    const allowedExtensions = [".doc", ".docx"];
    const extension = path.extname(file.originalname).toLowerCase();
    if (allowedExtensions.includes(extension)) {
        cb(null, true);
    } else {
        cb(new Error("Only DOC and DOCX files are allowed!"));
    }
};

const validateMagicBytes = async (req, res, next) => {
    if (!req.file) {
        return res.status(400).json({ message: "Please upload a document." });
    }
    try {
        const extension = path.extname(req.file.originalname).toLowerCase();
        const fileHandle = await fsp.open(req.file.path, "r");
        let signature;
        try {
            const buffer = Buffer.alloc(8);

            const { bytesRead } = await fileHandle.read(
                buffer, 0, 8, 0
            );
            signature = buffer.subarray(0, bytesRead);
        } finally {
            await fileHandle.close();
        }
        let isValid = false;
        if (extension === ".docx") {
            isValid =
                signature.length >= 4 &&
                signature.subarray(0, 4).equals(
                    Buffer.from([0x50, 0x4B, 0x03, 0x04])
                );
        }
        if (extension === ".doc") {
            isValid = signature.equals(
                Buffer.from([
                    0xD0, 0xCF, 0x11, 0xE0,
                    0xA1, 0xB1, 0x1A, 0xE1
                ])
            );
        }
        if (!isValid) {
            await fsp.unlink(req.file.path);
            return res.status(400).json({
                success: false,
                message: "Invalid file signature. File content does not match its extension."
            });
        }
        next();
    } catch (error) {
        await fsp.unlink(req.file.path).catch(() => { });
        return res.status(500).json({
            success: false,
            message: "Unable to validate uploaded file."
        });
    }
};

function assignDocumentId(req, res, next) {
    req.documentId = randomUUID();
    next();
}

const upload = multer({ storage: storage, fileFilter: fileFilter, limits: { fileSize: 5 * 1024 * 1024 } });
module.exports = { upload, validateMagicBytes, assignDocumentId };