import type { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    // Deletes ALL existing entries
    await knex("short").del();

    // Inserts seed entries
    await knex("short").insert([
        { id: 1, name: "jeme", link: "https://jeme.cz/" },
        { id: 2, name: "dns", link: "https://docs.google.com/presentation/d/1Q_mHta76KBqiAMJWh8L0ocFeMATa4tM8djnuWvOJXPY/edit?usp=sharing"}
    ]);
};
