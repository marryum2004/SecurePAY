const express = require('express');
const pool = require('./db');
const multer = require('multer');
const router = express.Router();

// === 1. BROKEN ACCESS CONTROL (VERTICAL) ===
// No role check! Any user can access this if they know the URL.
router.get('/admin/users', async (req, res) => {
    try {
        const result = await pool.query('SELECT id, email, role FROM users');
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// === 2. SQL INJECTION ===
// String concatenation in query
router.get('/transactions', async (req, res) => {
    try {
        const search = req.query.search || '';
        const query = `SELECT * FROM transactions WHERE description LIKE '%${search}%'`;
        const result = await pool.query(query);
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// === 3. IDOR / BOLA ===
// No ownership check. Change :id to view anyone's account.
router.get('/accounts/:id', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM accounts WHERE id = $1', [req.params.id]);
        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// === 4. BUSINESS LOGIC (NEGATIVE TRANSFERS) ===
// No amount > 0 check.
router.post('/transfers', async (req, res) => {
    try {
        const { from_account_id, to_account_id, amount, description } = req.body;
        
        await pool.query('UPDATE accounts SET balance = balance - $1 WHERE id = $2', [amount, from_account_id]);
        await pool.query('UPDATE accounts SET balance = balance + $1 WHERE id = $2', [amount, to_account_id]);
        
        const result = await pool.query(
            'INSERT INTO transactions (from_account_id, to_account_id, amount, description, status) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [from_account_id, to_account_id, amount, description, 'settled']
        );
        res.json({ message: 'Transfer successful', transaction: result.rows[0] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// === 5. UNRESTRICTED FILE UPLOAD ===
const storage = multer.diskStorage({
    destination: function (req, file, cb) { cb(null, 'uploads/') },
    filename: function (req, file, cb) { cb(null, file.originalname) } 
});
const upload = multer({ storage: storage });

router.post('/kyc/upload', upload.single('document'), async (req, res) => {
    try {
        const { user_id } = req.body;
        const result = await pool.query(
            'INSERT INTO kyc_documents (user_id, filename, original_name) VALUES ($1, $2, $3) RETURNING *',
            [user_id, req.file.filename, req.file.originalname]
        );
        res.json({ message: 'File uploaded', document: result.rows[0] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// === 6. STORED XSS & CSRF (Admin Freeze) ===
router.get('/admin/freeze', async (req, res) => {
    try {
        const { account_id } = req.query;
        await pool.query('UPDATE accounts SET status = $1 WHERE id = $2', ['frozen', account_id]);
        
        await pool.query('INSERT INTO audit_logs (user_id, action, ip_address) VALUES ($1, $2, $3)', 
            [1, `<script>alert('XSS: Account Frozen')</script>`, req.ip]);
            
        res.json({ message: 'Account frozen' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// === 7. AUDIT LOGS ===
router.get('/audit/logs', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM audit_logs ORDER BY created_at DESC');
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;