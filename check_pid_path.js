const { exec } = require('child_process');
const pid = 17132;
exec(`wmic process where processid=${pid} get ExecutablePath,CommandLine /value`, (err, stdout, stderr) => {
  if (err) {
    console.error('ERROR', err.message);
    return;
  }
  console.log(stdout);
  if (stderr) console.error(stderr);
});
