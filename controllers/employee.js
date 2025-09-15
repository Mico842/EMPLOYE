const pool = require('../config/db');

// Create employee
exports.createemployee = async (req, res) => {
  try {
    const { first_name,last_name,gender,date_of_birth,phone_number,email,department,job_title,salary,date_of_joining } = req.body;
    const [result] = await pool.query(
      'INSERT INTO employee (first_name,last_name,gender,date_of_birth,phone_number,email,department,job_title,salary,date_of_joining) VALUES (?, ?, ?, ?, ?,?,?,?,?,?)',
      [first_name,last_name,gender,date_of_birth,phone_number,email,department,job_title,salary,date_of_joining]
    );
    res.json({ message: 'employee created successfully', id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.countemployee = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT COUNT(*) AS count FROM employee');
    const count = rows[0].count;
    res.json({ count });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// Get all employee
exports.getAllemployee = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM employee');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get single employee by ID
exports.getappointmentsById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM employee WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: 'employee not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update employee by ID
exports.updateemployee = async (req, res) => {
  try {
    const { first_name,last_name,gender,date_of_birth,phone_number,email,department,job_title,salary,date_of_joining } = req.body;
    const { id } = req.params;

    await pool.query(
      'UPDATE employee SET first_name=?,last_name=?,gender=?,date_of_birth=?,phone_number=?,email=?,department=?,job_title=?,salary=?,date_of_joining = ? WHERE id = ?',
      [first_name,last_name,gender,date_of_birth,phone_number,email,department,job_title,salary,date_of_joining, id] // ✅ Fix: added id
    );

    res.json({ message: 'employee updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete employee by ID
exports.deleteemployee= async (req, res) => {
  try {
    await pool.query('DELETE FROM employee WHERE id = ?', [req.params.id]);
    res.json({ message: 'employee deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};