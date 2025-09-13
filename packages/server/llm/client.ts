import OpenAI from "openai";
import { InferenceClient } from "@huggingface/inference";
import SummarizePrompt from "../prompts/summarize-reviews.txt";

const OpenAIClient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const huggingfaceClient = new InferenceClient(process.env.HF_TOKEN);

type GenerateTextOptions = {
  model?: string;
  prompt: string;
  temperature?: number;
  maxTokens?: number;
  instructions?: string;
  previousResponseId?: string;
};

type GenerateTextResult = {
  id: string;
  text: string;
};

export const llmClient = {
  async generateText({
    model = "gpt-4.1",
    prompt,
    temperature = 0.2,
    maxTokens = 300,
    instructions,
    previousResponseId,
  }: GenerateTextOptions): Promise<GenerateTextResult> {
    const response = await OpenAIClient.responses.create({
      model,
      instructions,
      input: prompt,
      temperature,
      max_output_tokens: maxTokens,
      previous_response_id: previousResponseId,
    });
    return { id: response.id, text: response.output_text };
  },
  async summarizeReviews(text: string) {
    const chatCompletion = await huggingfaceClient.chatCompletion({
      provider: "cerebras",
      model: "meta-llama/Llama-3.1-8B-Instruct",
      messages: [
        {
          role: "system",
          content: SummarizePrompt,
        },
        {
          role: "user",
          content: text,
        },
      ],
    });
    return chatCompletion.choices[0]?.message.content || "";
  },
};
