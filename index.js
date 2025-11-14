import express from "express";
import multer from "multer";
import fs from "fs";
import path from "path";
import OpenAI from "openai";

const app = express();
const openai = new OpenAI();

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname) || ".webm";
    cb(null, Date.now() + ext);
  }
});

const upload = multer({ storage });

app.use(express.static("public"));

app.post("/transcribe", upload.single("audio"), async (req, res) => {
  try {
    const filePath = req.file.path;

    const transcription = await openai.audio.transcriptions.create({
      file: fs.createReadStream(filePath),
      model: "gpt-4o-transcribe"
    });

    const text = transcription.text;

    const result = await openai.images.generate({
      model: "gpt-image-1",
      prompt: text,
      size: "1024x1024"
    });

    fs.unlink(filePath, () => {});

    const imageBase64 = result.data[0].b64_json;

    res.json({ text, imageBase64 });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: String(err) });
  }
});

app.listen(3000);
