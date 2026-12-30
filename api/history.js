import { sql } from '../lib/db.js';
import { requireUser, handleError } from '../lib/auth.js';

// Every saved month, newest first — used by the History (payout) view.
export default async function handler(req, res) {
  try {
    const me = await requireUser(req, res);
    if (!me) return;
    if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
    const rows = await sql`SELECT period, data, version, updated_by, updated_at FROM payroll_sheets ORDER BY period DESC`;
    res.status(200).json({
      months: rows.map(r => ({ period: r.period, data: r.data, version: r.version, updatedBy: r.updated_by, updatedAt: r.updated_at })),
    });
  } catch (err) { handleError(res, err); }
}
