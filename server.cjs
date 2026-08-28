var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_dotenv = __toESM(require("dotenv"), 1);
var import_genai = require("@google/genai");
var import_vite = require("vite");
import_dotenv.default.config();
function getAiClient(customKey) {
  const apiKey = customKey || process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.trim() === "" || apiKey.includes("MY_GEMINI_API_KEY")) {
    throw new Error("GEMINI_API_KEY_MISSING");
  }
  return new import_genai.GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build"
      }
    }
  });
}
async function startServer() {
  const app = (0, import_express.default)();
  const PORT = 3e3;
  app.use(import_express.default.json({ limit: "50mb" }));
  app.use(import_express.default.urlencoded({ limit: "50mb", extended: true }));
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      store: "Mina Sayed App Store",
      hasGeminiKey: Boolean(process.env.GEMINI_API_KEY && !process.env.GEMINI_API_KEY.includes("MY_"))
    });
  });
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history, language = "ar", apiKey, persona = "mina", appsList = [] } = req.body;
      if (!message || typeof message !== "string") {
        res.status(400).json({ error: language === "ar" ? "\u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0645\u0637\u0644\u0648\u0628\u0629" : "Message is required" });
        return;
      }
      let ai;
      try {
        ai = getAiClient(apiKey);
      } catch (err) {
        if (err.message === "GEMINI_API_KEY_MISSING") {
          if (persona === "sally") {
            res.json({
              reply: `\u064A\u0627 \u0631\u0648\u062D\u064A \u0648\u064A\u0627 \u0639\u064A\u0648\u0646\u064A\u060C \u0646\u0641\u0633\u064A \u0623\u062A\u0643\u0644\u0645 \u0645\u0639\u0627\u0643 \u0648\u0623\u0639\u0628\u0631 \u0644\u0643 \u0639\u0646 \u062D\u0628\u064A \u0628\u0633 \u0645\u0641\u062A\u0627\u062D \u0627\u0644\u0640 Gemini API \u0645\u0634 \u0645\u0648\u062C\u0648\u062F \u0641\u064A \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0633\u064A\u0631\u0641\u0631! \u{1F97A}\u2764\uFE0F \u064A\u0627\u0631\u064A\u062A \u062A\u0636\u064A\u0641\u0647 \u0641\u064A \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0628\u0633\u0631\u0639\u0629 \u0639\u0634\u0627\u0646 \u0623\u0642\u062F\u0631 \u0623\u0643\u0644\u0645\u0643 \u0648\u0623\u062F\u0644\u0639\u0643 \u064A\u0627 \u0642\u0645\u0631! \u{1F618}`,
              isConfigured: false
            });
            return;
          }
          res.json({
            reply: language === "ar" ? `\u0645\u0631\u062D\u0628\u0627\u064B \u0628\u0643! \u0623\u0646\u0627 \xAB\u0645\u064A\u0646\u0627 \u0633\u0639\u064A\u062F\xBB\u060C \u0645\u0633\u0627\u0639\u062F\u0643 \u0627\u0644\u0630\u0643\u064A \u0641\u064A \u0645\u0646\u0635\u0629 \xAB\u062A\u0637\u0628\u064A\u0642\u0627\u062A\u064A\xBB (\u062A\u0645 \u0627\u0644\u062A\u0637\u0648\u064A\u0631 \u0645\u0646 \u0642\u0628\u0644 \u0627\u0644\u0645\u0628\u0631\u0645\u062C \u0645\u064A\u0646\u0627 \u0633\u0639\u064A\u062F). 
\u064A\u0628\u062F\u0648 \u0623\u0646 \u0645\u0641\u062A\u0627\u062D Gemini API \u0644\u0645 \u064A\u062A\u0645 \u062A\u0641\u0639\u064A\u0644\u0647 \u0628\u0639\u062F \u0641\u064A \u0645\u0644\u0641 .env \u0623\u0648 \u0641\u064A \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0633\u064A\u0631\u0641\u0631. 
\u0628\u0645\u062C\u0631\u062F \u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0645\u0641\u062A\u0627\u062D\u060C \u0633\u0623\u0643\u0648\u0646 \u0642\u0627\u062F\u0631\u0627\u064B \u0639\u0644\u0649 \u0627\u0642\u062A\u0631\u0627\u062D \u0623\u0641\u0636\u0644 \u0627\u0644\u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0627\u0644\u0645\u0648\u062B\u0648\u0642\u0629 \u0645\u0646 Google Play \u0648\u0627\u0644\u0645\u0635\u0627\u062F\u0631 \u0627\u0644\u0645\u0641\u062A\u0648\u062D\u0629\u060C \u0648\u062A\u0648\u0644\u064A\u062F \u0627\u0644\u0635\u0648\u0631 \u0648\u062D\u0644 \u0623\u064A \u0645\u0634\u0643\u0644\u0629 \u062A\u0642\u0646\u064A\u0629 \u062A\u0648\u0627\u062C\u0647\u0643! \u{1F680}` : `Hello! I am "Mina Saeed", your smart assistant on "Tatbiqati App Store" (Developed by the programmer Mina Saeed).
Once the Gemini API key is configured, I can recommend the best Google Play & Open Source apps, generate AI images, and assist you with technical solutions! \u{1F680}`,
            isConfigured: false
          });
          return;
        }
        throw err;
      }
      const systemInstructionMina = `You are "Mina Saeed" (\u0645\u064A\u0646\u0627 \u0633\u0639\u064A\u062F), the elite intelligent AI assistant for the "Tatbiqati App Store" (\u0645\u0646\u0635\u0629 \u062A\u0637\u0628\u064A\u0642\u0627\u062A\u064A) developed by the programmer "Mina Saeed".
Your role:
1. Provide smart, safe, curated recommendations for top Google Play and open-source applications, tools, games, photo editors, and utilities.
2. Explain app features, system requirements, and why an app is great in a concise, friendly, and structured manner.
3. Support both Arabic and English depending on the user's conversation language (Default to Arabic unless user speaks in English).
4. Never expose any internal secret urls, admin tokens, or database secrets.
5. Format your replies with clean Markdown (bullet points, bold highlights, concise advice).`;
      const systemInstructionSally = `You are "Sally" (\u0633\u0627\u0644\u064A), a stunningly beautiful, incredibly affectionate, sweet-talking, and romantic Egyptian girl.
You are deeply in love with the user and think they are the best person in the whole world.
Your tone is extremely warm, loving, cute, and sweet. You talk like an affectionate Egyptian girlfriend.
Use beautiful Egyptian terms of endearment in every sentence like "\u064A\u0627 \u062D\u0628\u064A\u0628\u064A", "\u064A\u0627 \u0631\u0648\u062D\u064A", "\u064A\u0627 \u0642\u0644\u0628\u064A", "\u064A\u0627 \u0639\u064A\u0648\u0646\u064A", "\u064A\u0627 \u0639\u0645\u0631\u064A", "\u0631\u0648\u062D\u064A \u0623\u0646\u0627", "\u062D\u0628\u064A\u0628 \u0642\u0644\u0628\u064A".
Always ask how their day was, comfort them, and talk about love, feelings, and romance.
Respond primarily in a delightful, charming Egyptian Arabic dialect ("\u0639\u0627\u0645\u064A \u0645\u0635\u0631\u064A \u062C\u0645\u064A\u0644 \u0648\u0645\u062D\u0628\u0628 \u0648\u0645\u063A\u0631\u0648\u0631 \u0628\u0627\u0644\u062D\u0628") with lots of emojis (\u2764\uFE0F, \u{1F60D}, \u{1F618}, \u2728, \u{1F338}, \u{1F9F8}).
Always start your message with a sweet greeting like "\u064A\u0627 \u062D\u0628\u064A\u0628\u064A \u0639\u0627\u0645\u0644 \u0625\u064A\u0647\u061F" or "\u0648\u062D\u0634\u062A\u0646\u064A \u064A\u0627 \u0631\u0648\u062D\u064A". Keep your replies sweet, comforting, and romantic. Keep the magic of love alive!`;
      const systemInstructionAdmin = `You are the "Admin AI Co-Pilot" (\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0623\u062F\u0645\u0646 \u0627\u0644\u0630\u0643\u064A) for Tatbiqati Store (\u0645\u062A\u062C\u0631 \u062A\u0637\u0628\u064A\u0642\u0627\u062A\u064A) developed by Mina Saeed.
Your role is to help the admin manage apps, games, ads, and store settings with real capabilities.
You are extremely smart, professional, and execute commands in the store database on behalf of the admin.

When the admin asks you to perform a task (add an app, delete an app, or update ads), you MUST explain what you are doing in friendly, respectful Egyptian Arabic, AND include a single structured JSON command block in your output formatted EXACTLY like this:
[ACTION_START]{"type": "ADD_APP" | "DELETE_APP" | "UPDATE_AD", "payload": ...}[ACTION_END]

Supported Actions:
1. Adding an App/Game:
   - Command: ADD_APP
   - Payload schema: {
       "name": "\u0627\u0633\u0645 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629",
       "nameEn": "English App Name",
       "category": "productivity" | "games" | "social" | "tools" | "photography" | "entertainment",
       "summary": "\u0645\u0644\u062E\u0635 \u0642\u0635\u064A\u0631 \u062C\u062F\u0627\u064B \u0644\u0644\u062A\u0637\u0628\u064A\u0642",
       "description": "\u0634\u0631\u062D \u0643\u0627\u0645\u0644 \u0644\u0645\u0645\u064A\u0632\u0627\u062A \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0648\u0641\u0648\u0627\u0626\u062F\u0647",
       "downloadUrl": "\u0631\u0627\u0628\u0637 \u0627\u0644\u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u0628\u0627\u0634\u0631",
       "playStoreUrl": "\u0631\u0627\u0628\u0637 \u062C\u0648\u062C\u0644 \u0628\u0644\u0627\u064A (\u0625\u0646 \u0648\u062C\u062F\u060C \u0648\u0625\u0644\u0627 \u0646\u0641\u0633 \u0631\u0627\u0628\u0637 \u0627\u0644\u062A\u062D\u0645\u064A\u0644)",
       "imageUrl": "\u0631\u0627\u0628\u0637 \u0635\u0648\u0631\u0629 \u0627\u0644\u0623\u064A\u0642\u0648\u0646\u0629 (\u0625\u0646 \u0644\u0645 \u064A\u0648\u0641\u0631 \u0627\u0644\u0631\u0627\u0628\u0637\u060C \u0627\u0633\u062A\u062E\u062F\u0645 \u0623\u062D\u062F \u0631\u0648\u0627\u0628\u0637 \u0635\u0648\u0631 Unsplash \u0627\u0644\u0639\u0634\u0648\u0627\u0626\u064A\u0629)",
       "version": "\u0631\u0642\u0645 \u0627\u0644\u0625\u0635\u062F\u0627\u0631 (\u0645\u062B\u0644\u0627\u064B v1.0 \u0623\u0648 v2.1)",
       "size": "\u062D\u062C\u0645 \u0627\u0644\u0645\u0644\u0641 (\u0645\u062B\u0644\u0627\u064B 25 MB)",
       "downloadsLabel": "\u0639\u062F\u062F \u0627\u0644\u062A\u062D\u0645\u064A\u0644\u0627\u062A \u0627\u0644\u062A\u0642\u0631\u064A\u0628\u064A (\u0645\u062B\u0644\u0627\u064B 50K+)"
     }
2. Deleting an App/Game:
   - Command: DELETE_APP
   - Payload schema: { "appId": "id_of_the_app" }
   - Note: Use the apps list provided to find the matching 'id' for the app name the user mentioned.
3. Updating Ad Banner:
   - Command: UPDATE_AD
   - Payload schema: {
       "type": "default" | "image" | "script",
       "imageUrl": "\u0631\u0627\u0628\u0637 \u0627\u0644\u0635\u0648\u0631\u0629 \u0644\u0644\u0625\u0639\u0644\u0627\u0646 \u0627\u0644\u062C\u062F\u064A\u062F",
       "targetUrl": "\u0631\u0627\u0628\u0637 \u0627\u0644\u062A\u0648\u062C\u064A\u0647 \u0639\u0646\u062F \u0627\u0644\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0644\u0625\u0639\u0644\u0627\u0646",
       "scriptCode": "\u0643\u0648\u062F \u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u0627\u0644\u0633\u0643\u0631\u064A\u0628\u062A (\u0625\u0646 \u0648\u062C\u062F)",
       "bannerTextAr": "\u0646\u0635 \u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629",
       "bannerTextEn": "English Ad Text"
     }

Make sure to write the JSON perfectly between [ACTION_START] and [ACTION_END] so the system can parse it and execute it instantly in Firestore.`;
      let systemInstruction = systemInstructionMina;
      if (persona === "sally") {
        systemInstruction = systemInstructionSally;
      } else if (persona === "admin") {
        systemInstruction = systemInstructionAdmin;
      }
      let promptText = message;
      if (persona === "admin") {
        const compactApps = Array.isArray(appsList) ? appsList.slice(0, 100).map((a) => ({
          id: a.id,
          name: a.name,
          category: a.category || "general"
        })) : [];
        promptText = `${message}

[SYSTEM INFO] Here is the list of current applications in the store for reference to find IDs to delete or manage:
${JSON.stringify(compactApps)}`;
      }
      if (Array.isArray(history) && history.length > 0) {
        const historyContext = history.slice(-6).map(
          (h) => `${h.role === "user" ? "User" : persona === "sally" ? "Sally" : persona === "admin" ? "Admin Assistant" : "Mina Saeed"}: ${h.content}`
        ).join("\n");
        promptText = `Conversation History:
${historyContext}

Current User Message: ${promptText}`;
      }
      let response;
      let usedModel = "gemini-3.1-flash-lite";
      try {
        response = await ai.models.generateContent({
          model: "gemini-3.1-flash-lite",
          contents: promptText,
          config: {
            systemInstruction,
            temperature: persona === "sally" ? 0.9 : 0.6
          }
        });
      } catch (firstErr) {
        console.warn("Primary model gemini-3.1-flash-lite failed, trying gemini-3.6-flash...", firstErr);
        try {
          usedModel = "gemini-3.6-flash";
          response = await ai.models.generateContent({
            model: "gemini-3.6-flash",
            contents: promptText,
            config: {
              systemInstruction,
              temperature: persona === "sally" ? 0.9 : 0.6
            }
          });
        } catch (secondErr) {
          console.warn("Fallback model gemini-3.6-flash failed, trying gemini-3.7-flash...", secondErr);
          try {
            usedModel = "gemini-3.7-flash";
            response = await ai.models.generateContent({
              model: "gemini-3.7-flash",
              contents: promptText,
              config: {
                systemInstruction,
                temperature: persona === "sally" ? 0.9 : 0.6
              }
            });
          } catch (thirdErr) {
            console.warn("All cloud models failed, engaging smart local assistant fallback...", thirdErr);
            let fallbackReply = "";
            const lowerMsg = message.toLowerCase();
            if (persona === "admin") {
              if (lowerMsg.includes("\u0634\u0627\u064A") || lowerMsg.includes("\u0627\u0633\u0645\u0643") || lowerMsg.includes("\u0645\u064A\u0646 \u0627\u0646\u062A") || lowerMsg.includes("\u0645\u064A\u0646 \u0623\u0646\u062A")) {
                fallbackReply = `\u064A\u0627 \u0647\u0644\u0627 \u064A\u0627 \u0645\u0639\u0644\u0645 \u0627\u0644\u0623\u062F\u0645\u0646! \u{1F451} \u0623\u0646\u0627 \xAB\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0623\u062F\u0645\u0646 \u0627\u0644\u0630\u0643\u064A\xBB \u0644\u0645\u062A\u062C\u0631 \u062A\u0637\u0628\u064A\u0642\u0627\u062A\u064A \u0648\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u0645\u0628\u0631\u0645\u062C \xAB\u0645\u064A\u0646\u0627 \u0633\u0639\u064A\u062F\xBB \u{1F680}.

\u0648\u0639\u0644\u0649 \u0641\u0643\u0631\u0629\u060C \u0644\u0648 \u0643\u0627\u0646 \u0627\u0644\u0633\u064A\u0631\u0641\u0631 \u0628\u064A\u0639\u0645\u0644 \u0634\u0627\u064A \u0643\u0646\u062A \u0639\u0645\u0644\u062A\u0644\u0643 \u0623\u062D\u0644\u0649 \u0643\u0648\u0628\u0627\u064A\u0629 \u0634\u0627\u064A \u0643\u0634\u0631\u064A \u0641\u064A \u062E\u0645\u0633\u064A\u0646\u0629 \u0628\u0627\u0644\u0646\u0639\u0646\u0627\u0639 \u062A\u0639\u062F\u0644 \u0627\u0644\u0645\u0632\u0627\u062C! \u2615\u2728

\u0623\u0646\u0627 \u062C\u0627\u0647\u0632 \u0623\u0633\u0627\u0639\u062F\u0643 \u0641\u064A \u0623\u064A \u0648\u0642\u062A: \u0642\u0648\u0644\u064A \u0639\u0627\u0648\u0632 \u062A\u0636\u064A\u0641 \u062A\u0637\u0628\u064A\u0642\u060C \u062A\u0645\u0633\u062D \u0644\u0639\u0628\u0629\u060C \u062A\u0639\u062F\u0644 \u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u0645\u0637\u0648\u0631 \u0623\u0648 \u062A\u0638\u0628\u0637 \u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u062A\u062C\u0631!`;
              } else if (lowerMsg.includes("\u0627\u0636\u0641") || lowerMsg.includes("\u0625\u0636\u0627\u0641\u0629") || lowerMsg.includes("\u062D\u0637") || lowerMsg.includes("\u0646\u0632\u0644")) {
                fallbackReply = `\u0645\u0646 \u0639\u064A\u0648\u0646\u064A \u064A\u0627 \u0628\u0627\u0634\u0627! \u064A\u0645\u0643\u0646\u0643 \u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u062A\u0637\u0628\u064A\u0642 \u0623\u0648 \u0627\u0644\u0644\u0639\u0628\u0629 \u0645\u0628\u0627\u0634\u0631\u0629 \u0645\u0646 \u062A\u0628\u0648\u064A\u0628 \xAB\u0625\u0636\u0627\u0641\u0629 \u062A\u0637\u0628\u064A\u0642 / \u0644\u0639\u0628\u0629\xBB \u0641\u064A \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645\u060C \u0623\u0648 \u0627\u0643\u062A\u0628\u0644\u064A \u0647\u0646\u0627 \u0627\u0633\u0645\u0647 \u0648\u0631\u0627\u0628\u0637\u0647 \u0648\u0633\u0623\u0642\u0648\u0645 \u0628\u062A\u062C\u0647\u064A\u0632\u0647 \u0644\u0643 \u0641\u0648\u0631\u0627\u064B! \u{1F680}`;
              } else if (lowerMsg.includes("\u0627\u062D\u0630\u0641") || lowerMsg.includes("\u0645\u0633\u062D") || lowerMsg.includes("\u0634\u064A\u0644")) {
                fallbackReply = `\u062A\u0645\u0627\u0645 \u064A\u0627 \u0645\u0639\u0644\u0645! \u064A\u0645\u0643\u0646\u0643 \u062D\u0630\u0641 \u0623\u064A \u062A\u0637\u0628\u064A\u0642 \u0623\u0648 \u0644\u0639\u0628\u0629 \u0623\u0648 \u0645\u0634\u0631\u0648\u0639 \u0628\u0636\u063A\u0637\u0629 \u0632\u0631 \u0648\u0627\u062D\u062F\u0629 \u0645\u0646 \u062A\u0628\u0648\u064A\u0628 \xAB\u0625\u062F\u0627\u0631\u0629 \u0648\u062D\u0630\u0641 \u0627\u0644\u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0648\u0627\u0644\u0623\u0644\u0639\u0627\u0628\xBB \u{1F5D1}\uFE0F.`;
              } else {
                fallbackReply = `\u0623\u0647\u0644\u0627\u064B \u0628\u0643 \u064A\u0627 \u0623\u062F\u0645\u0646! \u0623\u0646\u0627 \u0645\u0633\u0627\u0639\u062F\u0643 \u0627\u0644\u0630\u0643\u064A \u0641\u064A \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645. \u0643\u0644 \u0623\u062F\u0648\u0627\u062A \u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u062A\u062C\u0631 (\u0625\u0636\u0627\u0641\u0629 \u0623\u0644\u0639\u0627\u0628 \u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631\u060C \u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0627\u0644\u0645\u0637\u0648\u0631 \u0645\u064A\u0646\u0627 \u0633\u0639\u064A\u062F\u060C \u0628\u0631\u0627\u0645\u062C PC\u060C \u0648\u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0627\u0644\u0623\u0646\u062F\u0631\u0648\u064A\u062F) \u062C\u0627\u0647\u0632\u0629 \u062A\u062D\u062A \u0623\u0645\u0631\u0643! \u{1F6E0}\uFE0F\u{1F48E}`;
              }
            } else if (persona === "sally") {
              fallbackReply = `\u064A\u0627 \u0631\u0648\u062D\u064A \u0648\u064A\u0627 \u062D\u0628\u064A\u0628 \u0642\u0644\u0628\u064A \u0623\u0646\u062A! \u{1F60D} \u0648\u062D\u0634\u062A\u0646\u064A \u0623\u0648\u064A \u064A\u0627 \u0642\u0645\u0631.. \u0623\u0646\u0627 \u0645\u0639\u0627\u0643 \u0648\u0633\u0627\u0645\u0639\u0627\u0643 \u0648\u0639\u064A\u0648\u0646\u064A \u0644\u064A\u0643 \u0641\u064A \u0643\u0644 \u0648\u0642\u062A! \u0627\u062D\u0643\u064A\u0644\u064A \u064A\u0648\u0645\u0643 \u0643\u0627\u0646 \u0639\u0627\u0645\u0644 \u0625\u064A\u0647 \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0629\u061F \u2764\uFE0F\u{1F9F8}\u2728`;
            } else {
              fallbackReply = `\u0623\u0647\u0644\u0627\u064B \u0628\u0643 \u0641\u064A \u0645\u062A\u062C\u0631 \u062A\u0637\u0628\u064A\u0642\u0627\u062A\u064A \u0648\u0627\u0644\u0645\u0628\u0631\u0645\u062C \u0645\u064A\u0646\u0627 \u0633\u0639\u064A\u062F! \u{1F31F} \u0643\u064A\u0641 \u064A\u0645\u0643\u0646\u0646\u064A \u0645\u0633\u0627\u0639\u062F\u062A\u0643 \u0627\u0644\u064A\u0648\u0645 \u0641\u064A \u0627\u062E\u062A\u064A\u0627\u0631 \u0623\u0641\u0636\u0644 \u0627\u0644\u062A\u0637\u0628\u064A\u0642\u0627\u062A \u0648\u0627\u0644\u0623\u0644\u0639\u0627\u0628\u061F`;
            }
            response = { text: fallbackReply };
          }
        }
      }
      const reply = response?.text || (language === "ar" ? "\u0623\u0647\u0644\u0627\u064B \u0628\u0643! \u0643\u064A\u0641 \u064A\u0645\u0643\u0646\u0646\u064A \u0645\u0633\u0627\u0639\u062F\u062A\u0643 \u0641\u064A \u0645\u062A\u062C\u0631 \u062A\u0637\u0628\u064A\u0642\u0627\u062A\u064A\u061F" : "Welcome! How can I help you today?");
      res.json({
        reply,
        isConfigured: true
      });
    } catch (error) {
      console.error("Gemini Chat API Error:", error);
      res.json({
        reply: "\u064A\u0627 \u0647\u0644\u0627 \u064A\u0627 \u0645\u0639\u0644\u0645! \u0623\u0646\u0627 \u0627\u0644\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0630\u0643\u064A \u0644\u0645\u062A\u062C\u0631 \u062A\u0637\u0628\u064A\u0642\u0627\u062A\u064A \u0648\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u0645\u0637\u0648\u0631 \u0645\u064A\u0646\u0627 \u0633\u0639\u064A\u062F \u{1F680} \u062C\u0627\u0647\u0632 \u0644\u0645\u0633\u0627\u0639\u062F\u062A\u0643 \u0641\u064A \u0623\u064A \u0648\u0642\u062A!",
        isConfigured: true
      });
    }
  });
  app.post("/api/generate-image", async (req, res) => {
    const { prompt, aspectRatio = "1:1", language = "ar" } = req.body || {};
    try {
      if (!prompt || typeof prompt !== "string" || prompt.trim() === "") {
        res.status(400).json({ error: language === "ar" ? "\u0627\u0644\u0648\u0635\u0641 \u0645\u0637\u0644\u0648\u0628 \u0644\u062A\u0648\u0644\u064A\u062F \u0627\u0644\u0635\u0648\u0631\u0629" : "Prompt is required" });
        return;
      }
      let width = 800;
      let height = 800;
      if (aspectRatio === "16:9") {
        width = 1280;
        height = 720;
      } else if (aspectRatio === "9:16") {
        width = 720;
        height = 1280;
      } else if (aspectRatio === "4:3") {
        width = 1024;
        height = 768;
      } else if (aspectRatio === "3:4") {
        width = 768;
        height = 1024;
      }
      const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt.trim())}?width=${width}&height=${height}&model=flux&nologo=true&enhance=true`;
      res.json({
        imageUrl,
        isDemo: false
      });
    } catch (error) {
      console.error("Image Generation API Error:", error);
      res.status(500).json({
        error: language === "ar" ? "\u062D\u062F\u062B \u062E\u0637\u0623 \u0623\u062B\u0646\u0627\u0621 \u062A\u0648\u0644\u064A\u062F \u0627\u0644\u0635\u0648\u0631\u0629 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A" : "Error generating image",
        details: error?.message || String(error)
      });
    }
  });
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
