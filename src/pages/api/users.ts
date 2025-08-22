import { NextApiRequest, NextApiResponse } from 'next';
import bcrypt from 'bcryptjs';
import { database } from '../../lib/database';
import { authenticate } from '../../lib/authenticate';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method === 'GET') {
      authenticate(req, res);
      const users = await database('Users').select('UserID', 'Name', 'Email');
      res.status(200).json(users);
    } else if (req.method === 'POST') {
      const { name, email, password } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({ error: 'Name, email, and password are required' });
      }

      const passwordHash = bcrypt.hashSync(password, 10);
      const newUser = { Name: name, Email: email, PasswordHash: passwordHash };

      const [userId] = await database('Users').insert(newUser).returning('UserID');
      res.status(201).json({ UserID: userId });
    } else {
      res.setHeader('Allow', ['GET', 'POST']);
      res.status(405).end(`Method ${req.method} Not Allowed`);
    }
  } catch (error) {
    console.error('Users API error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}