import OpenAI from "openai";


const client = new OpenAI({
  apiKey: process.env.API_KEY,
  baseURL: process.env.OPENAI_BASE_URL,
});


const response = await client.chat.completions.create({
  model: process.env.OPENAI_MODEL as string,
  messages: [
    {
      role: "system",
      content: "Please always answer in Javanese (Boso Jowo)",
    },
    {
      role: "user",
      content: "Do you know about Klaten City?",
    },
  ],
});

const result = response.choices[0]?.message.content;
console.log(result);
