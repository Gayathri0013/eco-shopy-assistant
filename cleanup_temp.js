const fs = require('fs');
const files = [
  'check_routes.js',
  'check_login_post.js',
  'check_login_api_post.js',
  'check_example_get.js',
  'check_port_5000.js',
  'check_pid.js',
  'check_pid_cmd.js',
  'check_pid_new.js',
  'verify_routes_source.js',
  'kill_backend.js',
  'kill_backend2.js',
  'kill_backend_pid.js',
];
files.forEach((file) => {
  try {
    fs.unlinkSync(file);
    console.log('removed', file);
  } catch (err) {
    // ignore missing files
  }
});
