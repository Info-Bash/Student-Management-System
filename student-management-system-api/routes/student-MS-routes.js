import express from 'express'
import { getHomeMessage, getAllstudent, getSingleStudent, addNewStudent, updateStudent, uploadStudentResult, addNewLevelGrade, deleteStudent } from '../controllers/studentMS-controller.js';

// create express route
const router = express.Router();

router.get('/', getHomeMessage);
router.get('/students', getAllstudent);
router.get('/student/:id', getSingleStudent);
router.post('/add/student/', addNewStudent);
router.put('/update/student/:id', updateStudent);
router.put('/upload/student/result/:id', uploadStudentResult);
router.put('/add/level/grade/:id/:levelid', addNewLevelGrade);
router.delete('/delete/student/:id', deleteStudent);

export default router;