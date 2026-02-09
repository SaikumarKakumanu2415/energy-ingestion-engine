import { Module } from '@nestjs/common';
import { Pool } from 'pg';
import { readFileSync } from 'fs';
import { join } from 'path';

@Module({
  providers: [
    {
      provide: 'PG_POOL',
      useFactory: async (): Promise<Pool> => {
        const { DB_HOST, DB_PORT, DB_USER, DB_PASS, DB_NAME } = process.env;

        if (!DB_PASS || !DB_NAME) {
          throw new Error('Database environment variables are not set');
        }

        const port = Number(DB_PORT ?? 5432);

        const adminPool = new Pool({
          host: DB_HOST,
          port,
          user: DB_USER,
          password: DB_PASS,
          database: 'postgres', // 👈 connect to default DB
        });

        const dbCheck = await adminPool.query(
          `SELECT 1 FROM pg_database WHERE datname = $1`,
          [DB_NAME],
        );

        if (dbCheck.rowCount === 0) {
          await adminPool.query(`CREATE DATABASE "${DB_NAME}"`);
        }

        await adminPool.end();

        const pool = new Pool({
          host: DB_HOST,
          port,
          user: DB_USER,
          password: DB_PASS,
          database: DB_NAME,
          max: 20,
          idleTimeoutMillis: 30_000,
          connectionTimeoutMillis: 10_000,
        });

        // 🔥 Load SQL schema automatically
        const sql = readFileSync(
          join(process.cwd(), 'db', 'init.sql'),
          'utf-8',
        );

        await pool.query(sql);

        return pool;
      },
    },
  ],
  exports: ['PG_POOL'],
})
export class DatabaseModule {}
