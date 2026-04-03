import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
    throw new Error("Missing MONGODB_URI");
}

declare global {
    // eslint-disable-next-line no-var
    var _mongoClient: MongoClient | undefined;
}

const globalForMongo = globalThis as typeof globalThis & {
    _mongoClient?: MongoClient;
};

export const client =
    globalForMongo._mongoClient ?? new MongoClient(uri);

if (process.env.NODE_ENV !== "production") {
    globalForMongo._mongoClient = client;
}