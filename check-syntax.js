const { spawnSync } = require('node:child_process');
const path = require('node:path');

const filesToCheck = ['index.js', 'port.js'];
let hasErrors = false;

for (const file of filesToCheck) {
  const filePath = path.join(__dirname, file);
  const result = spawnSync(process.execPath, ['--check', filePath], {
    encoding: 'utf8'
  });

  if (result.status === 0) {
    console.log(`${file}: syntax OK`);
  } else {
    hasErrors = true;
    console.error(`${file}: syntax error`);
    if (result.stderr) console.error(result.stderr.trim());
  }
}

process.exitCode = hasErrors ? 1 : 0;
