
import "dotenv/config";
import { QdrantClient } from "@qdrant/js-client-rest";

const qdrant = new QdrantClient({
  url: process.env.QDRANT_URL,
  apiKey: process.env.QDRANT_API_KEY,
});

async function main() {
  try {
    const response = await qdrant.getCollections();

    console.log("Qdrant connected successfully!");
    console.log("Available collections:", response.collections);
  } catch (error) {
    console.error("Qdrant connection failed:", error.message);
  }
}

main();
