/* eslint-disable no-undef */
const express = require('express');
const app = express();

const cors = require('cors');
app.use(cors());

const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/dashboard')
  .then(function () {
    console.log('Conectat la MongoDB!');
  })
  .catch(function (err) {
    console.error('Eroare conectare MongoDB:', err);
  });
const PORT = 3000;

const Project = require('./models/Project');
app.use(express.json());

app.get('/', function (req, res) {
  res.json({ message: 'Serverul functioneaza!' });
});

app.get('/api/projects', async function (req, res) {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: 'Eroare ' + err });
  }
});

app.get('/api/stats', async function (req, res) {
  try {
    const total = await Project.countDocuments();
    const done = await Project.countDocuments({ done: true });
    res.json({ total: total, done: done, inProgress: total - done });
  } catch (err) {
    res.status(500).json({ error: 'Eroare server: ' + err });
  }
});

// app.get('/api/projects/:id', function(req, res) {
//   const project = projects.find(p => p.id === parseInt(req.params.id));
//   if (!project) {
//     return res.status(404).json({ error: 'Not found' });
//   }
//   res.json(project);
// });

// app.get('/api/stats', function(req, res) {
//   res.json({
//     total: projects.length,
//     finalizate: projects.filter(p => p.done === true).length,
//     inLucru: projects.filter(p => p.done === false).length,
//   });
// });

app.post('/api/projects', async function (req, res) {
  try {
    const newProject = new Project({
      title: req.body.title,
      tech: req.body.tech,
      done: req.body.done || false,
    });
    const saved = await newProject.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/projects/:id', async function (req, res) {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Proiectul nu a fost găsit' });
    }
    res.json({ message: 'Șters cu succes', project: deleted });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/projects/:id', async function (req, res) {
  try {
    const updated = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: 'Not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.listen(PORT, function () {
  console.log('Server pornit pe http://localhost:' + PORT);
});