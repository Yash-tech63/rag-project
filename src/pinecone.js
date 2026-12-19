
import { Pinecone } from "@pinecone-database/pinecone";
import {
    PineconeEmbeddings,
    PineconeStore
} from "@langchain/pinecone";
import "dotenv/config";

if (!process.env.PINECONE_API_KEY) {
    throw new Error("PINECONE_API_KEY is missing");
}

export const embeddings = new PineconeEmbeddings({
    model: "multilingual-e5-large"
});

const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY
});

export const pineconeIndex = pc.index("company-policy");

export const namespace = "nova-vite-policy";

export const getVectorStore = () =>
    PineconeStore.fromExistingIndex(
        embeddings,
        {
            pineconeIndex,
            namespace
        }
    );
