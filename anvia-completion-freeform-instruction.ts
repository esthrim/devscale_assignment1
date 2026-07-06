import { OpenAIClient } from "@anvia/openai";
import { createCompletion } from "@anvia/core";

const openai = new OpenAIClient({
  apiKey: process.env.API_KEY,
  baseUrl: process.env.OPENAI_BASE_URL,
});


const openAIModel = openai.completionModel(process.env.OPENAI_MODEL);


const responseOpenAI = await createCompletion(openAIModel, {
  instructions:"Always answers with exaggerating stuff",
  input: "Hello, do you know about Klaten?",
});

console.log(responseOpenAI.text);

