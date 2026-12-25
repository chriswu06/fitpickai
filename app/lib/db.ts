import postgres from "postgres";

// Single shared connection pool. Reused across hot reloads in dev so we don't exhaust connections.
const globalForSql = globalThis as unknown as {sql?: postgres.Sql};

// prepare: false because Supabase's transaction pooler (port 6543) does not support prepared statements.
export const sql = globalForSql.sql ?? postgres(process.env.POSTGRES_URL!, {ssl: "require", prepare: false});

if (process.env.NODE_ENV !== "production") globalForSql.sql = sql;
