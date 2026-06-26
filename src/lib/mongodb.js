import { MongoClient } from "mongodb";

// Connection string and DB name come from environment variables (.env), never hardcoded.
const uri = import.meta.env.MONGODB_URI || process.env.MONGODB_URI;
const dbName = import.meta.env.MONGODB_DB || process.env.MONGODB_DB || "mediwell";

if (!uri) {
  throw new Error(
    "Missing MONGODB_URI environment variable. Add it to your .env file (see .env.example)."
  );
}

// Cache the client across requests/HMR so we don't open a new pool on every call.
let cached = globalThis.__mongo;
if (!cached) {
  cached = globalThis.__mongo = { client: null, promise: null };
}

export async function getDb() {
  if (cached.client) return cached.client.db(dbName);
  if (!cached.promise) {
    cached.promise = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
    }).connect();
  }
  cached.client = await cached.promise;
  return cached.client.db(dbName);
}

export async function getCollection(name) {
  const db = await getDb();
  return db.collection(name);
}
