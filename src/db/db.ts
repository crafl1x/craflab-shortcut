import knex from "knex";
import knexConfig from '../../knexfile.js';

const environment = "development";
const config = knexConfig[environment];

if (!config) {
    throw new Error(`Knex configuration for environment '${environment}' not found.`);
}

const db = knex(config);

export default db;