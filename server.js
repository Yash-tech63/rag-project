
import getllmResponse from "./src/llm.js";

const prompt = "What is GenAI?";

const response = await getllmResponse(prompt);

console.log(response);
