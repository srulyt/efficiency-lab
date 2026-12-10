import { databasePath, resetDatabase } from './database.js';

const args = process.argv.slice(2);
if (args.some((arg) => arg !== '--force')) {
  console.error('Usage: npm run db:reset -- [--force]');
  process.exitCode = 1;
} else {
  try {
    const path = databasePath();
    const database = resetDatabase(path, { force: args.includes('--force') });
    database.close();
    console.log(`Demo database initialized at ${path}.`);
  } catch (error) {
    console.error(error instanceof Error ? error.message : 'Unable to reset the database.');
    process.exitCode = 1;
  }
}
