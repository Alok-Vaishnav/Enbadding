# Vector Database Embedding Example

A small Node.js example that generates text embeddings with Google Gemini and stores and searches them in a Qdrant vector database.

## Requirements

- Node.js (with npm)
- A Gemini API key
- A reachable Qdrant instance and its URL (and API key if authentication is enabled)

## Setup

Open a terminal in `vector-database-js` and install the dependencies:

```bash
npm install
```

Create a `.env` file in `vector-database-js` with your credentials:

```dotenv
GEMINI_API_KEY=your_gemini_api_key
QDRANT_URL=https://your-qdrant-instance
QDRANT_API_KEY=your_qdrant_api_key
```

Keep `.env` private; it is excluded from Git. If your Qdrant instance does not require an API key, the `QDRANT_API_KEY` value may be left empty.

## Run the examples

Run these commands from `vector-database-js`:

```bash
# Check the Qdrant connection and list collections
node qdrant.js

# Create the collection used by the examples
node createCollection.js

# Generate document embeddings and upsert sample documents
node insertData.js

# Search interactively; enter "exit" to quit
node search.js

# Compare cosine similarity for a few example sentences (Gemini only)
node index.js
```

The Qdrant examples use a collection named `learning_docs`, 768-dimensional vectors, and cosine distance. Create the collection before inserting or searching documents. The insert and search scripts use Gemini's `RETRIEVAL_DOCUMENT` and `RETRIEVAL_QUERY` task types respectively.

## Files

- `index.js` — Generates embeddings and compares them with cosine similarity.
- `qdrant.js` — Checks the Qdrant connection and lists collections.
- `createCollection.js` — Creates the `learning_docs` collection.
- `insertData.js` — Embeds and inserts three sample documents.
- `search.js` — Prompts for a query and prints up to three matching documents.
