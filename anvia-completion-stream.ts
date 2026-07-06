import { OpenAIClient } from "@anvia/openai";
import { createCompletionStream } from "@anvia/core";

const openai = new OpenAIClient({
  apiKey: process.env.API_KEY,
  baseUrl: process.env.OPENAI_BASE_URL,
});


const openAIModel = openai.completionModel(process.env.OPENAI_MODEL);

const responseOpenAI = createCompletionStream(openAIModel, {
  instructions: "Please always answer with comedy, make every sentence to be funny",
  input: "Tell me what you know about Sumanto",
});

for await (const chunk of responseOpenAI) {
  if (chunk.type === "text_delta") {
    process.stdout.write(chunk.delta);
  }
}
