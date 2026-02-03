import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "@prisma/client";
import appConfig from "@/config/config";

const authAdapterDb = new PrismaMariaDb({
  host: appConfig.DB_HOST,
  port: Number(appConfig.DB_PORT),
  database: appConfig.DB_NAME,
  user: appConfig.DB_USER,
  password: appConfig.DB_PASSWORD,
  connectionLimit: 5,
  allowPublicKeyRetrieval: true,
});

export const db = new PrismaClient({
  adapter: authAdapterDb,
});

export async function connectToDB() {
  try {
    await db.$connect();
    console.log("[mysql database]: connected!");
  } catch (err) {
    console.log("[database]: connection error: ", err);
    await db.$disconnect();
  }
}
