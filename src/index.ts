import { eq, isNull } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { QueryResult } from "pg";
import { postsTable, usersTable } from "./schema";

const db = drizzle(process.env.DATABASE_URL!);

type Tables = typeof usersTable | typeof postsTable;

class Repository<TTable extends Tables> {
  private readonly db: typeof db;
  constructor(private readonly table: TTable) {
    this.db = db;
  }

  findAll(): Promise<TTable["$inferSelect"][]> {
    return (
      this.db
        .select()
        .from(this.table)
        // .from(this.table as never) // this work
        .where(isNull(this.table.deletedAt))
    );
  }

  softDelete(id: number): Promise<QueryResult<typeof this.table>> {
    return (
      this.db
        .update(this.table)
        .set({ deletedAt: new Date() })
        // .set({ deletedAt: new Date() } as never) // this work
        .where(eq(this.table.id, id))
    );
  }
}
export default Repository;
