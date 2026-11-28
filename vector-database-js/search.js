
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";
import { QdrantClient } from "@qdrant/js-client-rest";
import readline from "node:readline/promises";
import { stdin, stdout } from "node:process";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const qdrant = new QdrantClient({
  url: process.env.QDRANT_URL,
  apiKey: process.env.QDRANT_API_KEY,
});

const COLLECTION = "learning_docs";

// Generate query embedding
async function generateEmbedding(text) {
  const response = await ai.models.embedContent({
    model: "gemini-embedding-001",
    contents: text,
    config: {
      taskType: "RETRIEVAL_QUERY",
      outputDimensionality: 768,
    },
  });

  return response.embeddings[0].values;
}

// Search Qdrant
async function searchDocuments(query) {
  const queryVector = await generateEmbedding(query);

  const results = await qdrant.query(COLLECTION, {
    query: queryVector,
    limit: 3,
    with_payload: true,
  });

  console.log("\nSearch results:");

  if (results.points.length === 0) {
    console.log("No matching documents found.");
    return;
  }

  for (const result of results.points) {
    console.log("\n-------------------------");
    console.log("ID:", result.id);
    console.log("Text:", result.payload?.text);
    console.log("Category:", result.payload?.category);
    console.log("Similarity:", result.score.toFixed(4));
  }
}

// Interactive terminal
const rl = readline.createInterface({
  input: stdin,
  output: stdout,
});

async function main() {
  console.log("=== Vector Database Search ===");
  console.log("Type 'exit' to quit.\n");

  try {
    while (true) {
      const query = await rl.question("Ask your question: ");

      if (query.trim().toLowerCase() === "exit") {
        console.log("Goodbye!");
        break;
      }

      if (!query.trim()) continue;

      console.log("\nSearching...");
      await searchDocuments(query);
      console.log("");
    }
  } finally {
    rl.close();
  }
}

main().catch(console.error);
