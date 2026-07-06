import { OpenAIClient } from "@anvia/openai";
import { createCompletion, createParsedCompletion } from "@anvia/core";
import { z } from "zod";
import { tavily } from "@tavily/core";

const openai = new OpenAIClient({
  apiKey: process.env.API_KEY,
  baseUrl: process.env.OPENAI_BASE_URL,
});

const openAIModel = openai.completionModel(process.env.OPENAI_MODEL);

const QueriesSchema = z.object({
  queries: z.array(z.string())
});

const SYSTEM_INSTRUCTION = `
  You are expert in Researching about Company Details/
  Your job is to generate maximum 5 queries to get the details of the company.
  Example:
  - Getting the Company Board of Directors
  - Getting the Product and Services
  - Getting the Company Details
  - Getting the Company Investment Status
  - Getting the Company Website

`;

const generateQueries = await createParsedCompletion(openAIModel, {
  instructions: SYSTEM_INSTRUCTION,
  input: "PT. Ultra Sakti",
  schema: QueriesSchema,
});

console.log(generateQueries.data);

const tavilyClient = tavily({
  apiKey: process.env.TAVILY_API_KEY,
});

let content = "";

for (const query of generateQueries.data.queries.slice(0, 2)) {
  const searchResults = await tavilyClient.search(query, {
    includeAnswer: true,
  });

  const summarizedResult = await createCompletion(openAIModel, {
    instructions:
      "Summarize the search result into concise bullet points, include Date, Numbers, And everything important",
    input:
      `Search Query : ${query} \n \n ${JSON.stringify(searchResults.results)}`,
  });

  content += summarizedResult.text + "\n\n";
}

console.log(content);
