import { NextApiRequest, NextApiResponse } from 'next';
import { pool } from '../../lib/db';
import { authenticateAdmin } from '../../lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const token = req.headers.authorization;
  const admin = authenticateAdmin(token);

  if (!admin) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  if (req.method === 'POST') {
    const { sunbedId, availability, price } = req.body;
    try {
      await pool.query('UPDATE SunBeds SET availability = $1, price = $2 WHERE id = $3', [availability, price, sunbedId]);
      res.status(200).json({ message: 'Sun bed updated successfully' });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}