import OpenAI from "openai";
import { zodResponseFormat } from "openai/helpers/zod.js";
import { z } from "zod";

const client = new OpenAI({
  apiKey: process.env.API_KEY,
  baseURL: process.env.OPENAI_BASE_URL,
});

const QuerySchema = z.object({
  topic: z.string(),
  period: z.string(),
});

const response = await client.chat.completions.parse({
  model: process.env.OPENAI_MODEL as string,
  messages: [
    {
      role: "system",
      content: "Please extract the user question into the query",
    },
    {
      role: "user",
      content: "Please give me the sales report from january 2025 until december 2025",
    },
  ],
  response_format: zodResponseFormat(QuerySchema, "query"),
});

const result = response.choices[0]?.message.parsed;
console.log(result);
