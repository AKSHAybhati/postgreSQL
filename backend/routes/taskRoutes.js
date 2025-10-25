import express from 'express';
import pool from '../db/index.js';
import { verifyToken } from '../middleware/authMiddleware.js';
import { allTasks,newTasks,updateTasks,deleteTasks } from '../controllers/taskController.js';

const router = express.Router();

// Get all tasks for user
router.get('/', verifyToken, allTasks);

// Add new task
router.post('/', verifyToken, newTasks);

// Update task
router.put('/:id', verifyToken, updateTasks);

// Delete task
router.delete('/:id', verifyToken, deleteTasks);

export default router;
