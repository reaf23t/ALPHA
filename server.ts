import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import admin from "firebase-admin";

// Initialize Firebase Admin
if (process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_PRIVATE_KEY && process.env.FIREBASE_CLIENT_EMAIL) {
  try {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
      }),
    });
    console.log("Firebase Admin initialized");
  } catch (error) {
    console.error("Firebase Admin initialization error:", error);
  }
} else {
  console.warn("Firebase Admin credentials not found in env block. Skipping init.");
}

async function startServer() {
  const app = express();
  const PORT = 3000;
  app.use(express.json({ limit: "50mb" }));

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.post("/api/analyze", async (req, res) => {
    try {
      const { sources, level, topic } = req.body;
      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ error: "GEMINI_API_KEY is not set" });
      }

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const contents: any[] = [];
      let textPrompt = `Você é um tutor avançado e assistente de estudos. O usuário forneceu MÚLTIPLAS FONTES de conhecimento.
O assunto principal escolhido pelo usuário para focar as perguntas e o resumo é: ${topic || 'Geral (baseado nas fontes)'}.
Seu objetivo é cruzar essas informações e fornecer um **Resumo Unificado** voltado para o assunto desejado.
Tudo para que o usuário ESTUDE para uma prova e fique "CHAPADO" de concentrado.

Nível de profundidade desejado: ${level || 'Intermediário'}

Fontes recebidas:\n\n`;

      sources.forEach((s: any, i: number) => {
        if (s.type === 'text') {
          textPrompt += `Fonte ${i+1} (Texto digitado/colado):\n"""${s.content}"""\n\n`;
        } else if (s.type === 'file') {
          textPrompt += `Fonte ${i+1} (Arquivo fornecido na mensagem: ${s.name || 'Desconhecido'})\n\n`;
          contents.push({
            inlineData: {
              data: s.content,
              mimeType: s.mimeType || 'application/pdf'
            }
          });
        }
      });

      textPrompt += `Por favor, forneça em JSON estruturado com os seguintes campos:
{
  "visaoGeral": "Resumo integrado de 2-3 frases das fontes analisadas focado no assunto",
  "consenso": "O quanto as fontes concordam entre si (0 a 100%)",
  "conceitosChave": [
    {
      "titulo": "Nome do conceito",
      "fontes": [1, 2],
      "descricao": "Definição do conceito focado no assunto"
    }
  ],
  "divergencias": [
    "Divergência entre fonte X e fonte Y..."
  ],
  "resumoUnificado": "Um texto longo estruturado com tópicos e explicações profundas, focado no assunto",
  "explicacoesAdaptativas": {
    "NívelBásico": "Explicação como se fosse para um iniciante, usando analogias do dia a dia.",
    "NívelAvançado": "Explicação técnica e detalhada para quem já domina."
  },
  "quiz": [
    {
      "pergunta": "Pergunta de múltipla escolha para testar conhecimento, MUITO FOCADA no assunto escolhido. Crie pelo menos 15 a 25 perguntas neste array se as fontes tiverem conteúdo suficiente!!",
      "opcoes": ["Opção A", "Opção B", "Opção C", "Opção D"],
      "respostaCorreta": 0,
      "explicacao": "Explicação detalhada sobre porque essa é a resposta correta e porque as outras estão erradas."
    }
  ],
  "metaphors": [
     "Analogias para facilitar memorização do usuário"
  ],
  "extras": {
    "videoUrl": "Link de um vídeo do Youtube relacionado ao tema EX: https://www.youtube.com/watch?v=...",
    "memeQuery": "Termo de busca literal para GIF (Giphy) em inglês que represente o tema de forma engraçada."
  }
}

Responda SOMENTE com o JSON perfeitamente válido e nada mais. Não inclua \`\`\`json.`;

      contents.push({ text: textPrompt });

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: contents,
        config: {
          temperature: 0.2,
          responseMimeType: "application/json",
        }
      });

      const text = response.text;
      if (!text) {
          throw new Error("No text returned by Gemini");
      }
      
      let parsed;
      try {
          parsed = JSON.parse(text);
      } catch (e) {
          console.error("Failed to parse JSON:", text);
          return res.status(500).json({ error: "Invalid JSON from AI", raw: text });
      }

      res.json(parsed);

    } catch (error: any) {
      console.error("Error analyzing text:", error);
      res.status(500).json({ error: error.message });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
