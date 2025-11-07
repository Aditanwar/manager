import { Task } from '../models/Task.js';

export async function listTasks(req, res, next) {
  try {
    const { status, priority, q, sort = '-createdAt', page = 1, limit = 10 } = req.query;
    const filter = { userId: req.user._id };
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (q) filter.title = { $regex: q, $options: 'i' };
    const skip = (Number(page) - 1) * Number(limit);
    const [items, total] = await Promise.all([
      Task.find(filter).sort(sort).skip(skip).limit(Number(limit)),
      Task.countDocuments(filter),
    ]);
    res.json({ items, total, page: Number(page), limit: Number(limit) });
  } catch (err) {
    next(err);
  }
}

export async function getTask(req, res, next) {
  try {
    const task = await Task.findOne({ _id: req.params.id, userId: req.user._id });
    if (!task) return res.status(404).json({ error: { message: 'Not found' } });
    res.json({ task });
  } catch (err) {
    next(err);
  }
}

export async function createTask(req, res, next) {
  try {
    const payload = { ...req.body, userId: req.user._id };
    const task = await Task.create(payload);
    res.status(201).json({ task });
  } catch (err) {
    next(err);
  }
}

export async function updateTask(req, res, next) {
  try {
    const updates = req.body;
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      updates,
      { new: true }
    );
    if (!task) return res.status(404).json({ error: { message: 'Not found' } });
    res.json({ task });
  } catch (err) {
    next(err);
  }
}

export async function deleteTask(req, res, next) {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!task) return res.status(404).json({ error: { message: 'Not found' } });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

export async function stats(req, res, next) {
  try {
    const userId = req.user._id;
    const [byStatus, total] = await Promise.all([
      Task.aggregate([
        { $match: { userId } },
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
      Task.countDocuments({ userId }),
    ]);
    res.json({ byStatus, total });
  } catch (err) {
    next(err);
  }
}


