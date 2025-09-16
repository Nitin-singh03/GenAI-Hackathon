const fs = require("fs");
const pdfParse = require("pdf-parse");
const documentModel = require("../models/documentModel.js");

const uploadDocument = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // Read the uploaded file
    const dataBuffer = fs.readFileSync(req.file.path);

    // Parse the PDF
    const parsed = await pdfParse(dataBuffer);

    // Save to database
    const newDocument = new documentModel({
      userId: req.user.id,
      filename: req.file.originalname,
      content: parsed.text,
      uploadDate: new Date()
    });

    await newDocument.save();

    res.json({
      message: "File processed successfully",
      text: parsed.text,
      documentId: newDocument._id
    });

    // Delete the file afterwards
    fs.unlinkSync(req.file.path);
  } catch (err) {
    console.error("Error processing PDF:", err);
    res.status(500).json({ message: "Error parsing document" });
  }
};

module.exports = { uploadDocument };