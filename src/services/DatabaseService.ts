import { Pool } from 'pg';
import { validateData } from '../lib/validation';

class DatabaseService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: {
        rejectUnauthorized: false
      }
    });
  }

  async executeQuery(query: string, params: any[] = []): Promise<any> {
    try {
      const client = await this.pool.connect();
      try {
        const res = await client.query(query, params);
        return res.rows;
      } finally {
        client.release();
      }
    } catch (err) {
      console.error('Database query error:', err);
      throw new Error('Database operation failed.');
    }
  }

  async insertData(table: string, data: object): Promise<any> {
    const validData = validateData(table, data);
    const fields = Object.keys(validData);
    const values = Object.values(validData);
    const query = `INSERT INTO ${table} (${fields.join(', ')}) VALUES (${fields.map((_, i) => `$${i + 1}`).join(', ')}) RETURNING *`;
    return this.executeQuery(query, values);
  }

  async updateData(table: string, data: object, condition: string, conditionValues: any[]): Promise<any> {
    const validData = validateData(table, data);
    const fields = Object.keys(validData);
    const values = Object.values(validData);
    const setClause = fields.map((field, i) => `${field} = $${i + 1}`).join(', ');
    const query = `UPDATE ${table} SET ${setClause} WHERE ${condition} RETURNING *`;
    return this.executeQuery(query, [...values, ...conditionValues]);
  }
}

export default new DatabaseService();