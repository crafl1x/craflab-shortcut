import type { Knex } from "knex";

// Update with your config settings.

const config: { [key: string]: Knex.Config } = {
  development: {
    client: "sqlite3",
    connection: {
      filename: "./db.sqlite3"
    },
    useNullAsDefault: true,
    migrations: {
      directory: "./src/db/migrations",
      extension: "ts"
    },
    seeds: {
      directory: "./src/db/seeds",
      extension: "ts"
    }
  }

};

export default config;
