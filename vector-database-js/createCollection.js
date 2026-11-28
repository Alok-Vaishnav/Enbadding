
import "dotenv/config";
import { QdrantClient } from "@qdrant/js-client-rest";

const qdrant = new QdrantClient({
  url: process.env.QDRANT_URL,
  apiKey: process.env.QDRANT_API_KEY,
});

async function main() {
  const collectionName = "learning_docs";

  try {
    await qdrant.createCollection(collectionName, {
      vectors: {
        size: 768,
        distance: "Cosine",
      },
    });

    console.log("Collection created successfully!");

    const info = await qdrant.getCollection(collectionName);

    console.log("Collection name:", collectionName);
    console.log("Vector size:", info.config.params.vectors.size);
    console.log("Distance:", info.config.params.vectors.distance);

  } catch (error) {
    console.error("Error:", error.message);
  }
}

main();
