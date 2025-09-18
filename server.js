const express = require('express');
const app = express();
const bodyParser = require('body-parser');
app.use(bodyParser.json());

let patients = [];
let patientIdCounter = 1;

// Create patient
app.post('/patients', (req, res) => {
  const patient = { id: patientIdCounter++, ...req.body };
  patients.push(patient);
  res.status(201).json(patient);
});

// Read all patients
app.get('/patients', (req, res) => {
  res.json(patients);
});

// Read patient by ID
app.get('/patients/:id', (req, res) => {
  const patient = patients.find(p => p.id === parseInt(req.params.id));
  if (!patient) return res.status(404).send('Patient not found');
  res.json(patient);
});

// Update patient by ID
app.put('/patients/:id', (req, res) => {
  const patient = patients.find(p => p.id === parseInt(req.params.id));
  if (!patient) return res.status(404).send('Patient not found');
  Object.assign(patient, req.body);
  res.json(patient);
});

// Delete patient by ID
app.delete('/patients/:id', (req, res) => {
  patients = patients.filter(p => p.id !== parseInt(req.params.id));
  res.status(204).send();
});

const port = 3000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
