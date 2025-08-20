import { NextApiRequest, NextApiResponse } from 'next';
import { pool } from '../../lib/db';
import { authenticate } from '../../lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const token = req.headers.authorization;
  const user = authenticate(token);

  if (!user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const { sunbedId, bookingDate } = req.body;

  try {
    const result = await pool.query('INSERT INTO Bookings (user_id, sunbed_id, booking_date, status) VALUES ($1, $2, $3, $4) RETURNING *', [user.id, sunbedId, bookingDate, 'pending']);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}