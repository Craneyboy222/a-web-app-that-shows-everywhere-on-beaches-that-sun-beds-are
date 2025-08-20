import { Pool } from 'pg';

export abstract class BaseRepository<T> {
  protected pool: Pool;
  protected tableName: string;

  constructor(pool: Pool, tableName: string) {
    this.pool = pool;
    this.tableName = tableName;
  }

  async findById(id: number): Promise<T | null> {
    try {
      const result = await this.pool.query(`SELECT * FROM ${this.tableName} WHERE id = $1`, [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error(`Error finding by ID in ${this.tableName}:`, error);
      throw new Error('Database query error');
    }
  }

  async findAll(): Promise<T[]> {
    try {
      const result = await this.pool.query(`SELECT * FROM ${this.tableName}`);
      return result.rows;
    } catch (error) {
      console.error(`Error finding all in ${this.tableName}:`, error);
      throw new Error('Database query error');
    }
  }

  async create(entity: Partial<T>): Promise<T> {
    try {
      const keys = Object.keys(entity);
      const values = Object.values(entity);
      const params = keys.map((_, index) => `$${index + 1}`).join(', ');
      const result = await this.pool.query(
        `INSERT INTO ${this.tableName} (${keys.join(', ')}) VALUES (${params}) RETURNING *`,
        values
      );
      return result.rows[0];
    } catch (error) {
      console.error(`Error creating in ${this.tableName}:`, error);
      throw new Error('Database query error');
    }
  }

  async update(id: number, entity: Partial<T>): Promise<T | null> {
    try {
      const keys = Object.keys(entity);
      const values = Object.values(entity);
      const setClause = keys.map((key, index) => `${key} = $${index + 1}`).join(', ');
      const result = await this.pool.query(
        `UPDATE ${this.tableName} SET ${setClause} WHERE id = $${keys.length + 1} RETURNING *`,
        [...values, id]
      );
      return result.rows[0] || null;
    } catch (error) {
      console.error(`Error updating in ${this.tableName}:`, error);
      throw new Error('Database query error');
    }
  }

  async delete(id: number): Promise<void> {
    try {
      await this.pool.query(`DELETE FROM ${this.tableName} WHERE id = $1`, [id]);
    } catch (error) {
      console.error(`Error deleting in ${this.tableName}:`, error);
      throw new Error('Database query error');
    }
  }
}