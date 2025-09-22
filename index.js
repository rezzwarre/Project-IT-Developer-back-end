import { GoogleGenAI } from "@google/genai";
import "dotenv/config";
import express from "express";
import multer from "multer";
import fs from "fs/promises";
import cors from "cors";

const app = express();
const upload = multer();
const ai = new GoogleGenAI({});
//inisialisasi model ai
const geminiModels = {
  text: "gemini-2.5-flash-lite",
  image: "gemini-2.5-flash",
  audio: "gemini-2.5-flash-lite",
  document: "gemini-2.5-flash-lite",
};

//inisialisasi aplikasi back-end/server
app.use(cors()); // .use() -> panggil/bikin midlware
// app.use(() => {}); opsional
app.use(express.json());

//inisialisasi route-nya
//.get() .post() .fetch() delete() -> yang paling umum di pakai


app.post('/generate-text', async (req, res) => {
  //handle bagaimana request dilakukan oleh user
  
  const { message } = req.body || {};
  
  if (!message || typeof message !== 'string') {
    res.status(400).json({ message: "Pesan tidak ada atau foramatnya tidak sesuai"});
    return;
  }

  const response = await ai.models.generateContent({
    contents: message,
    model: geminiModels.text,
  });

  res.status(200).json({
    reply: response.text
  });

  
});

// async function main() {
//   const response = await ai.models.generateContent({
//     model: "gemini-2.5-flash",
//     contents: "Helloo",
//   });
//   console.log(response.text);
// }

// await main();

//panggil si app-nya di sini
const port = 3000;

app.listen(port, () => {

    console.log("I Love You", port);
});