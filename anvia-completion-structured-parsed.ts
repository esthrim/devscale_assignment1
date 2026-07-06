import { OpenAIClient } from "@anvia/openai";
import { createParsedCompletion } from "@anvia/core";
import { z } from "zod";

const openai = new OpenAIClient({
  apiKey: process.env.API_KEY,
  baseUrl: process.env.OPENAI_BASE_URL,
});

const EventSchema = z.object({
  title: z.string(),
  date: z.string(),
  location: z.string(),
});

const openAIModel = openai.completionModel(process.env.OPENAI_MODEL);

const responseOpenAI = await createParsedCompletion(openAIModel, {
  instructions: "Extract the user message into the event",
  input: "Next week, I want to go to the Moon",
  schema: EventSchema,
});

console.log(responseOpenAI.text);
