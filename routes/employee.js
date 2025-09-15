const express = require('express');
const router = express.Router();

// ✅ Make sure this path matches your actual folder name
const employeeController = require('../controllers/employee');

// 🔍 TEST ROUTE — to verify router is working
router.get('/test', (req, res) => {
  res.json({ message: 'employee router is working ✅' });
});

// 🩺 routes employee 
router.post('/create', employeeController.createemployee);
router.get('/Allemployee', employeeController.getAllemployee);
router.put('/update/:id', employeeController.updateemployee);
router.delete('/delete/:id', employeeController.deleteemployee);
router.get('/totalemployee', employeeController.countemployee);


module.exports = router;
