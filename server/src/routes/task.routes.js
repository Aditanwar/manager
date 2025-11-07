import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { listTasks, getTask, createTask, updateTask, deleteTask, stats } from '../controllers/task.controller.js';
import { validate } from '../middleware/validate.js';
import { createTaskSchema, updateTaskSchema } from '../validators/task.schema.js';

const router = Router();

router.use(requireAuth);
router.get('/', listTasks);
router.get('/stats', stats);
router.get('/:id', getTask);
router.post('/', validate(createTaskSchema), createTask);
router.patch('/:id', validate(updateTaskSchema), updateTask);
router.delete('/:id', deleteTask);

export default router;

