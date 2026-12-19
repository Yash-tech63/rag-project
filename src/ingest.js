// 1 load pdf
// 2 chunks them 
// 3 embeddings
// 4 store invector database

/** load the pdf file */
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf"
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { embeddings, pineconeIndex, namespace } from "./pinecone.js";
import { PineconeStore } from "@langchain/pinecone";
const loader = new PDFLoader("data/company-policy.pdf")
const docs = await loader.load();
console.log(docs)
/** chunks them */
const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 500,
    chunkOverlap: 100,
})
const chunks = await splitter.splitDocuments(docs);
console.log("chunks created", chunks)

/** embedding and store  in vectordb */
console.log("reach here")
await PineconeStore.fromDocuments(chunks, embeddings, {
    pineconeIndex,
    namespace
})
console.log("all data stored in vector db")