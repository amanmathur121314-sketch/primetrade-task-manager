const pool = require('../config/database');

exports.createTask = async (req, res, next) => {
  try {
    const { title, description, status, priority } = req.body;
    const userId = req.user.id;

    const result = await pool.query(
      'INSERT INTO tasks (title, description, status, priority, user_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [title, description || '', status || 'pending', priority || 'medium', userId]
    );

    res.status(201).json({
      message: 'Task created',
      task: result.rows[0]
    });
  } catch (err) {
    next(err);
  }
};

exports.getTasks = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const isAdmin = req.user.role === 'admin';

    let query = 'SELECT t.*, u.username as creator FROM tasks t JOIN users u ON t.user_id = u.id';
    let params = [];

    if (!isAdmin) {
      query += ' WHERE t.user_id = $1';
      params.push(userId);
    }

    query += ' ORDER BY t.created_at DESC';

    const result = await pool.query(query, params);
    res.json({ tasks: result.rows });
  } catch (err) {
    next(err);
  }
};

exports.getTaskById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const isAdmin = req.user.role === 'admin';

    const result = await pool.query(
      'SELECT t.*, u.username as creator FROM tasks t JOIN users u ON t.user_id = u.id WHERE t.id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const task = result.rows[0];

    if (!isAdmin && task.user_id !== userId) {
      return res.status(403).json({ error: 'Not authorized to view this task' });
    }

    res.json({ task });
  } catch (err) {
    next(err);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const isAdmin = req.user.role === 'admin';
    const { title, description, status, priority } = req.body;

    const existing = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);

    if (existing.rows.length === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const task = existing.rows[0];

    if (!isAdmin && task.user_id !== userId) {
      return res.status(403).json({ error: 'Not authorized to update this task' });
    }

    const result = await pool.query(
      'UPDATE tasks SET title = $1, description = $2, status = $3, priority = $4, updated_at = CURRENT_TIMESTAMP WHERE id = $5 RETURNING *',
      [
        title || task.title,
        description !== undefined ? description : task.description,
        status || task.status,
        priority || task.priority,
        id
      ]
    );

    res.json({
      message: 'Task updated',
      task: result.rows[0]
    });
  } catch (err) {
    next(err);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const isAdmin = req.user.role === 'admin';

    const existing = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);

    if (existing.rows.length === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const task = existing.rows[0];

    if (!isAdmin && task.user_id !== userId) {
      return res.status(403).json({ error: 'Not authorized to delete this task' });
    }

    await pool.query('DELETE FROM tasks WHERE id = $1', [id]);
    res.json({ message: 'Task deleted' });
  } catch (err) {
    next(err);
  }
};

exports.getTaskStats = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const isAdmin = req.user.role === 'admin';

    let query = 'SELECT status, COUNT(*) as count FROM tasks';
    let params = [];

    if (!isAdmin) {
      query += ' WHERE user_id = $1';
      params.push(userId);
    }

    query += ' GROUP BY status';

    const result = await pool.query(query, params);
    res.json({ stats: result.rows });
  } catch (err) {
    next(err);
  }
};
