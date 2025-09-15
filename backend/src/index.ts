import "reflect-metadata";
import * as dotenv from "dotenv";
import { buildSchema } from "type-graphql";
import { ApolloServer }  from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { CountryResolver } from "./resolvers/CountryResolver";
import { dataSource } from "./config/db";


type Query = {
  _empty: String
}

dotenv.config();

async function startServer() {
  await dataSource.initialize();
  const schema = await buildSchema ({
    resolvers: [CountryResolver],
  })
  const apolloServer = new ApolloServer({ schema });
  const { url } = await startStandaloneServer(apolloServer, {
    listen: {port: 4200}}
);
  console.log("✅ Server started on " + url);
};
startServer();
