import { Router } from 'express';
import {
  createDepartment,
  listDepartments,
  updateDepartment,
  deleteDepartment
} from '../controllers/departmentController.js';
import { authenticate } from '../middlewares/authMiddleware.js';

const router = Router();

router.post('/', authenticate, createDepartment);
router.get('/', authenticate, listDepartments);
router.put('/:id', authenticate, updateDepartment);
router.delete('/:id', authenticate, deleteDepartment);

export default router;

