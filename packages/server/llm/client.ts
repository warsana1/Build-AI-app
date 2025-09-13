import OpenAI from "openai";
import { InferenceClient } from "@huggingface/inference";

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
  async generateTextHF(text: string) {
    const output = await huggingfaceClient.summarization({
      model: "facebook/bart-large-cnn",
      inputs: text,
      provider: "hf-inference",
    });
    return output.summary_text;
  },
};
