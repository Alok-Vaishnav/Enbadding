
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";
import { QdrantClient } from "@qdrant/js-client-rest";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const qdrant = new QdrantClient({
  url: process.env.QDRANT_URL,
  apiKey: process.env.QDRANT_API_KEY,
});

const COLLECTION = "learning_docs";

// Generate embedding
async function generateEmbedding(text) {
  const response = await ai.models.embedContent({
    model: "gemini-embedding-001",
    contents: text,
    config: {
      taskType: "RETRIEVAL_DOCUMENT",
      outputDimensionality: 768,
    },
  });

  return response.embeddings[0].values;
}

// Insert documents into Qdrant
async function insertDocuments() {
  const documents = [
    {
      id: 1,
      text: "JavaScript is a programming language used for web development.",
      category: "Programming",
    },
    {
      id: 2,
      text: "Python is widely used for artificial intelligence and machine learning.",
      category: "Artificial Intelligence",
    },
    {
      id: 3,
      text: "Vector databases store numerical embeddings for similarity search.",
      category: "Vector Database",
    },
  ];

  const points = [];

  for (const doc of documents) {
    const vector = await generateEmbedding(doc.text);

    points.push({
      id: doc.id,
      vector: vector,
      payload: {
        text: doc.text,
        category: doc.category,
      },
    });

    console.log(`Generated embedding for document ${doc.id}`);
  }

  await qdrant.upsert(COLLECTION, {
    points,
    wait: true,
  });

  console.log("\nDocuments inserted successfully!");
  console.log("Total records:", points.length);
}

insertDocuments().catch(console.error);

