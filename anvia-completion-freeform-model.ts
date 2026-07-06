import { OpenAIClient } from "@anvia/openai";
import { AnthropicClient } from "@anvia/anthropic";
import { createCompletion } from "@anvia/core";

const openai = new OpenAIClient({
  apiKey: process.env.API_KEY,
  baseUrl: process.env.OPENAI_BASE_URL,
});

const anthropic = new AnthropicClient({
    apiKey:process.env.API_KEY,
    baseUrl:process.env.ANTHROPIC_BASE_URL
})

const openAIModel = openai.completionModel(process.env.OPENAI_MODEL);
const anthropicModel = anthropic.completionModel(process.env.ANTHROPIC_MODEL);


const responseOpenAI = await createCompletion(openAIModel, {
  input: "Hello, do you know about Klaten?",
});

console.log(responseOpenAI.text);


const responseAnthropic = await createCompletion(anthropicModel, {
  input: "Hello, do you know about Klaten?",
});


console.log(responseAnthropic.text);