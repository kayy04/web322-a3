/********************************************************************************
* WEB322 – Assignment 03
*
* I declare that this assignment is my own work in accordance with Seneca's
* Academic Integrity Policy:
* https://www.senecapolytechnic.ca/about/policies/academic-integrity-policy.html
*
* Name: UMME QULSUM KHAN
* Student ID: 105381248
* Date: November 26, 2025
*
* Module: projects.js
*
* Citation:
* Used ChatGPT to assist with converting JSON-based data loading to Sequelize
* model queries, mapping project → sector relationships, and handling async logic.
********************************************************************************/
require('dotenv').config();
require('pg');
const Sequelize = require('sequelize');

// Connect to Neon Postgres using DATABASE_URL
let sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  dialectOptions: {
    ssl: { require: true, rejectUnauthorized: false },
  },
});

// Define Sector model
const Sector = sequelize.define(
  'Sector',
  {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    sector_name: Sequelize.STRING,
  },
  {
    timestamps: false,
  }
);

// Define Project model
const Project = sequelize.define(
  'Project',
  {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: Sequelize.STRING,
    feature_img_url: Sequelize.STRING,
    summary_short: Sequelize.TEXT,
    intro_short: Sequelize.TEXT,
    impact: Sequelize.TEXT,
    original_source_url: Sequelize.STRING,
    sector_id: Sequelize.INTEGER,
  },
  {
    timestamps: false,
  }
);

// Relationship — Each project belongs to a sector
Project.belongsTo(Sector, { foreignKey: 'sector_id' });

// Initialize database tables
function initialize() {
  return sequelize.sync();
}

// Get all projects
function getAllProjects() {
  return Project.findAll({ include: [Sector] })
    .then((data) => data)
    .catch(() => Promise.reject('No projects found'));
}

// Get one project by ID
function getProjectById(projectId) {
  return Project.findAll({
    include: [Sector],
    where: { id: projectId },
  }).then((projects) => {
    if (projects.length > 0) return projects[0];
    else throw 'Unable to find requested project';
  });
}

// Get projects by sector (case-insensitive)
function getProjectsBySector(sector) {
  return Project.findAll({
    include: [Sector],
    where: {
      '$Sector.sector_name$': {
        [Sequelize.Op.iLike]: `%${sector}%`,
      },
    },
  }).then((projects) => {
    if (projects.length > 0) return projects;
    else throw 'Unable to find requested projects';
  });
}

// Export functions + models
module.exports = {
  initialize,
  getAllProjects,
  getProjectById,
  getProjectsBySector,
  Project,
  Sector,
};
