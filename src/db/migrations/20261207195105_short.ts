import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
    return knex.schema.createTable('short', (table) => {
        table.increments('id'),
        table.string('name').unique(),
        table.string('link')
    });
}


export async function down(knex: Knex): Promise<void> {
    return knex.schema.dropTable('short');
}
