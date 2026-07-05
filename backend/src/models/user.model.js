const { pool } = require('../config/db');

const findByEmail = async (email) => {
  const [rows] = await pool.execute('SELECT * FROM users WHERE email = :email', { email });
  return rows[0] || null;
};

const findById = async (userId) => {
  const [rows] = await pool.execute(
    'SELECT user_id, full_name, email, role, is_active, created_at FROM users WHERE user_id = :userId',
    { userId },
  );
  return rows[0] || null;
};

const createUser = async ({ full_name, email, password_hash, role }) => {
  const [result] = await pool.execute(
    `INSERT INTO users (full_name, email, password_hash, role)
     VALUES (:full_name, :email, :password_hash, :role)`,
    { full_name, email, password_hash, role },
  );
  return findById(result.insertId);
};

module.exports = { findByEmail, findById, createUser };
