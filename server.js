const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views/index.html'));
});

app.post('/submit', (req, res) => {
  const { name, roll, email } = req.body;
  console.log(`Student Info - Name: ${name}, Roll: ${roll}, Email: ${email}`);
  res.send("Student data submitted successfully!");
});

app.listen(3000, '0.0.0.0', () => {
  console.log("Server running on port 3000");
});
