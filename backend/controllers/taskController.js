import pool from '../db/index.js';
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const allTasks = async (req, res) => {
  const userId = req.user.id;
  try {
    const result = await pool.query('SELECT * FROM tasks WHERE user_id=$1 ORDER BY created_at DESC', [userId]);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const newTasks = async (req, res) => {
  const { title, description } = req.body;
  const userId = req.user.id;
  try {
    const result = await pool.query(
      'INSERT INTO tasks (user_id, title, description) VALUES ($1, $2, $3) RETURNING *',
      [userId, title, description]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateTasks = async (req, res) => {
  const { title, description } = req.body;
  const userId = req.user.id;
  const { id } = req.params;
  try {
    const result = await pool.query(
      'UPDATE tasks SET title=$1, description=$2 WHERE id=$3 AND user_id=$4 RETURNING *',
      [title, description, id, userId]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const deleteTasks = async (req, res) => {
  const userId = req.user.id;
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM tasks WHERE id=$1 AND user_id=$2', [id, userId]);
    res.json({ message: 'Task deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
