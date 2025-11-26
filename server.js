/********************************************************************************
 * WEB322 – Assignment 03
 *
 * I declare that this assignment is my own work in accordance with Seneca's
 * Academic Integrity Policy:
 *
 * https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html
 *
 * Name: UMME QULSUM KHAN
 * Student ID: 105381248
 * Date: ___________________
 *
 * Published URL: _____________________________________
 ********************************************************************************/
require('dotenv').config();
const express = require('express');
const app = express();
const projectData = require('./modules/projects');

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');

const HTTP_PORT = process.env.PORT || 8080;

projectData
  .initialize()
  .then(() => {
    app.listen(HTTP_PORT, () => {
      console.log(`Server listening on port: ${HTTP_PORT}`);
    });
  })
  .catch((err) => console.log('Initialization failed:', err));

// Routes
app.get('/', (req, res) => res.render('home'));
app.get('/about', (req, res) => res.render('about'));

app.get('/solutions/projects', (req, res) => {
  const sector = req.query.sector;
  const data = sector
    ? projectData.getProjectsBySector(sector)
    : projectData.getAllProjects();

  data
    .then((projects) => res.render('projects', { projects }))
    .catch((err) => res.status(404).render('404', { message: err }));
});

app.get('/solutions/projects/:id', (req, res) => {
  projectData
    .getProjectById(req.params.id)
    .then((project) => res.render('project', { project }))
    .catch((err) => res.status(404).render('404', { message: err }));
});

// 404 Handler
app.use((req, res) => {
  res
    .status(404)
    .render('404', { message: "Sorry, we couldn't find that page!" });
});
