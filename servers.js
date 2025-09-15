// server.js
const express = require('express');
const cors = require('cors');
const app = express();
const employeeroutes = require('./routes/employee');

app.use(cors());
app.use(express.json());
app.use('/api/employee',employeeroutes);
const PORT = 8000;
app.listen(PORT, () => {
  console.log('server is running successifully ')
  console.log(`Server running on http://localhost:${PORT}`);
});