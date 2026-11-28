
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Generate embedding
async function generateEmbedding(text) {
  const response = await ai.models.embedContent({
    model: "gemini-embedding-001",
    contents: text,
    config: {
      taskType: "SEMANTIC_SIMILARITY",
      outputDimensionality: 768,
    },
  });

  return response.embeddings[0].values;
}

// Calculate magnitude
function calculateMagnitude(vector) {
  const sum = vector.reduce(
    (total, value) => total + value ** 2,
    0
  );

  return Math.sqrt(sum);
}

// Calculate dot product
function calculateDotProduct(a, b) {
  return a.reduce(
    (sum, value, index) => sum + value * b[index],
    0
  );
}

// Calculate cosine similarity
function cosineSimilarity(a, b) {
  const dotProduct = calculateDotProduct(a, b);

  const magnitudeA = calculateMagnitude(a);
  const magnitudeB = calculateMagnitude(b);

  return dotProduct / (magnitudeA * magnitudeB);
}

async function main() {
  const text1 = "JavaScript is a programming language.";
  const text2 = "JavaScript is used for web development.";
  const text3 = "I love eating pizza.";

  console.log("Generating embeddings...");

  const embedding1 = await generateEmbedding(text1);
  const embedding2 = await generateEmbedding(text2);
  const embedding3 = await generateEmbedding(text3);

  const similarity12 = cosineSimilarity(
    embedding1,
    embedding2
  );

  const similarity13 = cosineSimilarity(
    embedding1,
    embedding3
  );

  console.log("\nSimilarity Results:");

  console.log("Sentence 1 vs Sentence 2:", similarity12);
  console.log("Sentence 1 vs Sentence 3:", similarity13);
}

main().catch(console.error);
