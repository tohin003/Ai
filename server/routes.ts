import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { chatRequestSchema, type ChatRequest } from "@shared/schema";
import { callMultipleAI } from "./ai-services";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Chat endpoint - handles multi-AI requests
  app.post("/api/chat", async (req, res) => {
    try {
      const parseResult = chatRequestSchema.safeParse(req.body);
      if (!parseResult.success) {
        return res.status(400).json({
          error: "Invalid request data",
          details: parseResult.error.errors
        });
      }
      
      const { message, enabledModels, chatId } = parseResult.data;
      
      let currentChatId = chatId;
      
      // Create new chat if no chatId provided
      if (!currentChatId) {
        const chat = await storage.createChat({
          title: message.substring(0, 50) + (message.length > 50 ? "..." : "")
        });
        currentChatId = chat.id;
      }
      
      // Save user message
      const userMessage = await storage.createMessage({
        chatId: currentChatId,
        content: message,
        role: "user",
        aiModel: null
      });
      
      // Call all enabled AI models
      const aiResponses = await callMultipleAI(message, enabledModels);
      
      // Save AI responses
      const savedResponses = await Promise.all(
        aiResponses.map(async (aiResponse) => {
          if (aiResponse.response && !aiResponse.error) {
            await storage.createMessage({
              chatId: currentChatId!,
              content: aiResponse.response,
              role: "assistant", 
              aiModel: aiResponse.modelId
            });
          }
          return {
            modelId: aiResponse.modelId,
            modelName: aiResponse.modelName,
            response: aiResponse.response || "",
            error: aiResponse.error
          };
        })
      );
      
      res.json({
        chatId: currentChatId,
        userMessage: {
          id: userMessage.id,
          content: userMessage.content,
          createdAt: userMessage.createdAt
        },
        aiResponses: savedResponses
      });
      
    } catch (error) {
      console.error("Chat API error:", error);
      res.status(500).json({ 
        error: "Failed to process chat request",
        details: error instanceof Error ? error.message : "Unknown error" 
      });
    }
  });

  // Get chat history
  app.get("/api/chats", async (req, res) => {
    try {
      const chats = await storage.getAllChats();
      res.json(chats);
    } catch (error) {
      console.error("Get chats error:", error);
      res.status(500).json({ error: "Failed to get chats" });
    }
  });

  // Get messages for a specific chat
  app.get("/api/chats/:chatId/messages", async (req, res) => {
    try {
      const { chatId } = req.params;
      const messages = await storage.getMessagesByChat(chatId);
      res.json(messages);
    } catch (error) {
      console.error("Get messages error:", error);
      res.status(500).json({ error: "Failed to get messages" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
