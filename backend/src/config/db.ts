import "reflect-metadata";
import { DataSource } from "typeorm";
import { Country } from "../entities/Country";

export const dataSource = new DataSource({
  type: "sqlite",
  database: "data.sqlite",
  entities: [Country],
  synchronize: true,
  logging: false,
});
