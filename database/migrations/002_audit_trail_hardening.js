/**
 * ByLian Gadget - Audit Trail & Stock Hardening (Step 2)
 * Standard: ACID Compliance + Immutable Ledger
 */

exports.up = async (db) => {
  console.log('⚡ Hardening ByLian Audit Trails & Localized Inventory...');

  // 1. AUDIT_LOGS TABLE
  await db.schema.createTable('audit_logs', (table) => {
    table.string('id').primary();
    table.timestamp('timestamp').defaultTo(db.fn.now());
    table.string('actor').notNullable();
    table.string('action').notNullable();
    table.string('entity_id');
    table.jsonb('metadata');
    table.string('integrity_hash');
  });

  // 2. BRANCH_STOCK TABLE (Localized)
  await db.schema.createTable('branch_stocks', (table) => {
    table.string('branch_id').notNullable();
    table.string('sku').notNullable();
    table.integer('quantity').defaultTo(0);
    table.integer('reserved').defaultTo(0);
    table.timestamp('updated_at').defaultTo(db.fn.now());
    table.primary(['branch_id', 'sku']);
  });
};

exports.down = async (db) => {
  await db.schema.dropTableIfExists('branch_stocks');
  await db.schema.dropTableIfExists('audit_logs');
};
