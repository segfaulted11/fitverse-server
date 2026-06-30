import { MongoClient, ServerApiVersion } from "mongodb";

let db;
let client;

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  client = new MongoClient(uri, {
    serverApi: {
      version: ServerApiVersion.v1,
      strict: true,
      deprecationErrors: true,
    },
  });

  await client.connect();

  db = client.db(process.env.DB_NAME);

  console.log("✅ MongoDB Connected Successfully");
};

export const getDB = () => db;