import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const chats = pgTable("chats", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const messages = pgTable("messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  chatId: varchar("chat_id").references(() => chats.id).notNull(),
  content: text("content").notNull(),
  role: text("role").notNull(), // 'user' or 'assistant'
  aiModel: text("ai_model"), // which AI model responded (null for user messages)
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertChatSchema = createInsertSchema(chats).pick({
  title: true,
});

export const insertMessageSchema = createInsertSchema(messages).pick({
  chatId: true,
  content: true,
  role: true,
  aiModel: true,
});

// API request/response schemas
export const chatRequestSchema = z.object({
  message: z.string().min(1),
  enabledModels: z.array(z.enum(["gemini", "perplexity", "deepseek"])),
  chatId: z.string().nullable().optional(),
});

export const aiResponseSchema = z.object({
  modelId: z.string(),
  modelName: z.string(),
  response: z.string(),
  error: z.string().optional(),
});

export const chatResponseSchema = z.object({
  chatId: z.string(),
  userMessage: z.object({
    id: z.string(),
    content: z.string(), 
    createdAt: z.date(),
  }),
  aiResponses: z.array(aiResponseSchema),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertChat = z.infer<typeof insertChatSchema>;
export type Chat = typeof chats.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type Message = typeof messages.$inferSelect;
export type ChatRequest = z.infer<typeof chatRequestSchema>;
export type AIResponse = z.infer<typeof aiResponseSchema>;
export type ChatResponse = z.infer<typeof chatResponseSchema>;
