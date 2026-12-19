import { configDotenv } from "dotenv";
configDotenv();
import { Pinecone } from "@pinecone-database/pinecone";

if (!process.env.PINECONE_API_KEY) {
    throw new Error("PINECONE_API_KEY is missing");
}



const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY
});

await pc.createIndex({
    name: "company-policy",
    dimension: 1024,
    metric: "cosine",
    spec: { serverless: { cloud: "aws", region: "us-east-1" } },
    waitUntilReady: true,

})
console.log("index created")