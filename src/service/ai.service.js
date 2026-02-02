require('dotenv').config();

const { GoogleGenAI } = require('@google/genai')

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

async function generateCaption(base64ImageFile) {
  const contents = [
    {
      inlineData: {
        mimeType: "image/jpeg",
        data: base64ImageFile,
      },
    },
    { text: "Caption this image." },
  ];

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: contents,
    config: {
      systemInstruction: `
    you are an export in generating caption for image.
    your caption should be short and concise.
    you use hashTags and emojis in the caption. 
    `
    }
  });
  return response.text;
}

module.exports = generateCaption;