import getllmResponse from "./llm.js";
import { getVectorStore } from "./pinecone.js";
let question = " How many paid annual leaves do full-time employees receive of google? "

let vectorStore = await getVectorStore();
const result = await vectorStore.similaritySearch(question, 3)
const context = result.map((docs) =>
    docs.pageContent
).join("\n");
const prompt = `Answer the questions from only this context
if the answer is not in the conext just say "i dont know" 
const:${context}
question:${question}`

const response = await getllmResponse(prompt)
console.log(response)