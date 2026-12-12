const express = require('express');
const pool = require('./db');
const multer = require('multer');
const path = require('path');
const router = express.Router();

// --- MOCK AUTH MIDDLEWARE ---
const requireAdmin = (req, res, next) => {
    const userRole = req.headers['x-user-role'] || 'customer'; 
    if (userRole !== 'admin') {
        return res.status(403).json({ error: 'Forbidden: Admin access required' });
    }
    next();
};

// === 1. FIXED: Broken Access Control (Vertical) ===
router.get('/admin/users', requireAdmin, async (req, res) => {
    try {
        const result = await pool.query('SELECT id, email, role FROM users');
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// === 2. FIXED: SQL Injection ===
router.get('/transactions', async (req, res) => {
    try {
        const search = req.query.search || '';
        const query = `SELECT * FROM transactions WHERE description LIKE $1`;
        const result = await pool.query(query, [`%${search}%`]);
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// === 3. FIXED: IDOR / BOLA ===
router.get('/accounts/:id', async (req, res) => {
    try {
        const accountId = req.params.id;
        const currentUserId = req.headers['x-user-id'] || '3'; // Simulated logged-in user
        
        const account = await pool.query('SELECT * FROM accounts WHERE id = $1', [accountId]);
        
        if (account.rows.length === 0) return res.status(404).json({ error: 'Not found' });
        if (account.rows[0].user_id !== parseInt(currentUserId)) {
            return res.status(403).json({ error: 'Forbidden: You do not own this account' });
        }
        
        res.json(account.rows[0]);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// === 4. FIXED: Business Logic (Negative Transfers) ===
router.post('/transfers', async (req, res) => {
    try {
        const { from_account_id, to_account_id, amount, description } = req.body;
        
        if (amount <= 0) {
            return res.status(400).json({ error: 'Transfer amount must be greater than zero' });
        }
        
        await pool.query('UPDATE accounts SET balance = balance - $1 WHERE id = $2', [amount, from_account_id]);
        await pool.query('UPDATE accounts SET balance = balance + $1 WHERE id = $2', [amount, to_account_id]);
        
        const result = await pool.query(
            'INSERT INTO transactions (from_account_id, to_account_id, amount, description, status) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [from_account_id, to_account_id, amount, description, 'settled']
        );
        res.json({ message: 'Transfer successful', transaction: result.rows[0] });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// === 5. FIXED: Unrestricted File Upload ===
const storage = multer.diskStorage({
    destination: function (req, file, cb) { cb(null, 'uploads/') },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname);
        cb(null, file.fieldname + '-' + uniqueSuffix + ext); 
    }
});
const upload = multer({ 
    storage: storage,
    limits: { fileSize: 2 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
        if (allowedTypes.includes(file.mimetype)) cb(null, true);
        else cb(new Error('Invalid file type. Only JPEG, PNG, and PDF are allowed.'));
    }
});

router.post('/kyc/upload', upload.single('document'), async (req, res) => {
    try {
        const { user_id } = req.body;
        const result = await pool.query(
            'INSERT INTO kyc_documents (user_id, filename, original_name) VALUES ($1, $2, $3) RETURNING *',
            [user_id, req.file.filename, req.file.originalname]
        );
        res.json({ message: 'File uploaded securely', document: result.rows[0] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// === 6. FIXED: CSRF & Stored XSS ===
router.post('/admin/freeze', requireAdmin, async (req, res) => {
    try {
        const { account_id } = req.body;
        
        if (req.headers['x-csrf-token'] !== 'secure-csrf-token') {
            return res.status(403).json({ error: 'Invalid CSRF token' });
        }

        await pool.query('UPDATE accounts SET status = $1 WHERE id = $2', ['frozen', account_id]);
        
        const sanitizedAction = "Admin frozen account " + parseInt(account_id);
        await pool.query('INSERT INTO audit_logs (user_id, action, ip_address) VALUES ($1, $2, $3)', 
            [1, sanitizedAction, req.ip]);
            
        res.json({ message: 'Account frozen securely' });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// === 7. FIXED: Audit Logs ===
router.get('/audit/logs', requireAdmin, async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM audit_logs ORDER BY created_at DESC');
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;