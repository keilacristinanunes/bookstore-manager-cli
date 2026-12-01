import { pool } from './db/connection';
import { runner } from 'node-pg-migrate';

async function runMigrations() {
  const client = await pool.connect();

  try {
    await runner({
      dbClient: client,
      dir: 'migrations',
      direction: 'up',
      migrationsTable: 'pgmigrations',
    });

    console.log('Migrações executadas com sucesso!');
  } catch (error) {
    console.error('Erro ao executar migrations:', error);
  } finally {
    client.release();
  }
}

runMigrations();