import { OpenAIClient } from "@anvia/openai";
import { createCompletionStream, Message } from "@anvia/core";
import { input } from "@inquirer/prompts";

const openai = new OpenAIClient({
  apiKey: process.env.API_KEY,
  baseUrl: process.env.OPENAI_BASE_URL,
});

const openAIModel = openai.completionModel(process.env.OPENAI_MODEL);

const memoryMessage: Message[] = [];

async function main() {
  while (true) {
    const userInput = await input({ message: "You : " });

    if (userInput === "exit") {
      break;
    }

    memoryMessage.push(Message.user(userInput));

    const responseOpenAI = createCompletionStream(openAIModel, {
      instructions:
        "Please always answer with comedy, make every sentence to be funny",
      input: userInput,
      messages: memoryMessage,
    });

    let assistantMessage = "";

    console.log("Assistant : ");
    for await (const chunk of responseOpenAI) {
      if (chunk.type === "text_delta") {
        process.stdout.write(chunk.delta);
        assistantMessage += chunk.delta;
      }
    }
    console.log();
    memoryMessage.push(Message.assistant(assistantMessage));
  }
}

main();
