import { DataSource } from "typeorm";

export default new DataSource({
  type: "mysql",
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  synchronize: true,
});
