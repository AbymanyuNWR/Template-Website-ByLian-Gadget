/**
 * ByLian Gadget - Initial Schema Migration (Step 1)
 * Focus: ACID Integrity & Relational Sovereignty
 */

exports.up = async (db) => {
  console.log('🚀 Executing initial Singularity schema...');

  // 1. USERS TABLE
  await db.schema.createTable('users', (table) => {
    table.uuid('id').primary();
    table.string('email').unique().notNullable();
    table.string('password_hash').notNullable();
    table.jsonb('pii_metadata'); // Masked metadata
    table.timestamps(true, true);
  });

  // 2. PRODUCTS TABLE
  await db.schema.createTable('products', (table) => {
    table.string('sku').primary();
    table.string('name').notNullable();
    table.decimal('price', 14, 2);
    table.integer('stock_global').defaultTo(0);
    table.jsonb('attributes'); // Neural layout config
  });

  // 3. ORDERS TABLE
  await db.schema.createTable('orders', (table) => {
    table.uuid('id').primary();
    table.uuid('user_id').references('id').inTable('users');
    table.string('status').notNullable();
    table.decimal('total', 14, 2);
    table.timestamp('created_at').defaultTo(db.fn.now());
  });
};

exports.down = async (db) => {
  await db.schema.dropTableIfExists('orders');
  await db.schema.dropTableIfExists('products');
  await db.schema.dropTableIfExists('users');
};
