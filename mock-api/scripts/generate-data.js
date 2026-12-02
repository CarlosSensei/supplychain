const fs = require('fs');
const path = require('path');

const seedDir = path.join(__dirname, '..', 'seed');
const outputFile = path.join(__dirname, '..', 'db.json');

const db = {
  suppliers: require(path.join(seedDir, 'suppliers.json')),
  facilities: require(path.join(seedDir, 'facilities.json')),
  routes: require(path.join(seedDir, 'routes.json')),
  risks: require(path.join(seedDir, 'risks.json')),
  incidents: require(path.join(seedDir, 'incidents.json')),
  dashboard: require(path.join(seedDir, 'dashboard.json'))
};

fs.writeFileSync(
  outputFile,
  JSON.stringify(db, null, 2)
);

console.log('db.json generated successfully');