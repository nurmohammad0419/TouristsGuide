require('child_process').execSync('node photojob/download.js && node photojob/name-search.js', { stdio: 'inherit' });
