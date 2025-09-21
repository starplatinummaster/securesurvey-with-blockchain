const express = require('express');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');
const app = express();
const cors = require('cors');
const PORT = 5000;

//since frontend and backend server points are different
app.use(cors());

// Middleware
app.use(bodyParser.json());

// API Endpoint to handle survey responses
app.post('/api/survey/:surveyId', (req, res) => {
  const surveyId = req.params.surveyId; // e.g., survey1, survey2, etc.
  const response = req.body;

  // Determine file path based on survey ID
  const filePath = path.join(__dirname, 'data', `${surveyId}.json`);

  // Read existing data, append new response, and save
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading file:', err);
      return res.status(500).send('Error reading survey data');
    }

    let responses = [];
    if (data) {
      responses = JSON.parse(data);
    }
    responses.push(response);

    fs.writeFile(filePath, JSON.stringify(responses, null, 2), (err) => {
      if (err) {
        console.error('Error writing file:', err);
        return res.status(500).send('Error saving survey response');
      }
      res.status(200).send('Response recorded');
    });
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
