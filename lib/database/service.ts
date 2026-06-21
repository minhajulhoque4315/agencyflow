import type { PostgrestError } from "@supabase/supabase-js";
import type { AgencyflowDatabaseClient } from "@/lib/database/client";
import type { TableInsert, TableName, TableRow, TableUpdate } from "@/types/database";

type QueryOptions = {
  agencyId?: string;
  includeDeleted?: boolean;
  limit?: number;
};

type QueryResult<TData> = {
  data: TData | null;
  error: PostgrestError | null;
};

type SelectQuery<TData> = PromiseLike<QueryResult<TData[]>> & {
  eq(column: string, value: unknown): SelectQuery<TData>;
  is(column: string, value: unknown): SelectQuery<TData>;
  limit(count: number): SelectQuery<TData>;
  maybeSingle(): PromiseLike<QueryResult<TData | null>>;
};

type MutationQuery<TData> = {
  eq(column: string, value: unknown): MutationQuery<TData>;
  select(columns?: string): MutationResultQuery<TData>;
};

type MutationResultQuery<TData> = {
  single(): PromiseLike<QueryResult<TData>>;
};

type TableQuery = {
  select<TData>(columns?: string): SelectQuery<TData>;
  insert<TData>(values: unknown): MutationResultQuery<TData>;
  update<TData>(values: unknown): MutationQuery<TData>;
};

type DatabaseAdapter = {
  from(table: string): TableQuery;
};

function getAdapter(client: AgencyflowDatabaseClient): DatabaseAdapter {
  return client as unknown as DatabaseAdapter;
}

function throwIfError(error: PostgrestError | null) {
  if (error) {
    throw new Error(error.message);
  }
}

function applyTenantScope<TData>(query: SelectQuery<TData>, options: QueryOptions) {
  let scopedQuery = query;

  if (options.agencyId) {
    scopedQuery = scopedQuery.eq("agency_id", options.agencyId);
  }

  if (!options.includeDeleted) {
    scopedQuery = scopedQuery.is("deleted_at", null);
  }

  if (options.limit) {
    scopedQuery = scopedQuery.limit(options.limit);
  }

  return scopedQuery;
}

export function createDatabaseService(client: AgencyflowDatabaseClient) {
  const adapter = getAdapter(client);

  const service = {
    async list<TTable extends TableName>(
      table: TTable,
      options: QueryOptions = {}
    ): Promise<TableRow<TTable>[]> {
      const query = adapter.from(table).select<TableRow<TTable>>("*");
      const { data, error } = await applyTenantScope(query, options);
      throwIfError(error);

      return data ?? [];
    },

    async getById<TTable extends TableName>(
      table: TTable,
      id: string,
      options: QueryOptions = {}
    ): Promise<TableRow<TTable> | null> {
      let query = adapter.from(table).select<TableRow<TTable>>("*").eq("id", id);

      if (options.agencyId) {
        query = query.eq("agency_id", options.agencyId);
      }

      if (!options.includeDeleted) {
        query = query.is("deleted_at", null);
      }

      const { data, error } = await query.maybeSingle();
      throwIfError(error);

      return data;
    },

    async create<TTable extends TableName>(
      table: TTable,
      values: TableInsert<TTable>
    ): Promise<TableRow<TTable>> {
      const { data, error } = await adapter
        .from(table)
        .insert<TableRow<TTable>>(values)
        .single();
      throwIfError(error);

      if (!data) {
        throw new Error(`No row returned after creating ${table}`);
      }

      return data;
    },

    async update<TTable extends TableName>(
      table: TTable,
      id: string,
      values: TableUpdate<TTable>,
      options: QueryOptions = {}
    ): Promise<TableRow<TTable>> {
      let query = adapter.from(table).update<TableRow<TTable>>(values).eq("id", id);

      if (options.agencyId) {
        query = query.eq("agency_id", options.agencyId);
      }

      const { data, error } = await query.select("*").single();
      throwIfError(error);

      if (!data) {
        throw new Error(`No row returned after updating ${table}`);
      }

      return data;
    },

    async softDelete<TTable extends TableName>(
      table: TTable,
      id: string,
      options: QueryOptions = {}
    ): Promise<TableRow<TTable>> {
      return service.update(
        table,
        id,
        {
          deleted_at: new Date().toISOString()
        } as TableUpdate<TTable>,
        options
      );
    }
  };

  return service;
}
