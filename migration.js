// migration.js
const pool = require('./config/db');

async function runMigration() {
  try {
    // Create EMPLOYEE database and switch to it
    await pool.query("CREATE DATABASE IF NOT EXISTS EMPLOYEE");
    await pool.query("USE EMPLOYEE");

    // Create appointments table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS employee (
        id INT AUTO_INCREMENT PRIMARY KEY,
        first_name VARCHAR(50) NOT NULL,
        last_name VARCHAR(100) NOT NULL,
       gender VARCHAR(100) NOT NULL,
        phone_number VARCHAR(20) NOT NULL,
        email VARCHAR(100) NOT NULL,
        department VARCHAR(100) NOT NULL,
        job_title VARCHAR(100) NOT NULL,
        salary DECIMAL(10,2) NOT NULL,
        date_of_joining DATE NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log("✅ Migration completed: 'employee' table ready!");
    process.exit(0);
  } catch (err) {
    console.error(" Migration failed:", err.message);
    process.exit(1);
  }
}

runMigration();
