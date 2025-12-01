const https = require('https');
const fs = require('fs');

const url = 'https://v0.dev/api/export?b=b_gI1rlbiUz62&token=eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIn0..pov4KOSIZb9cjS70.l3h6dQQ9cwVBxUWo_eLk-WHAFcaqNZEnmxE-pvpzplUcnmvRwlWhAqn1t1c.Cs0QP60d8_yL2v2u4MQaOg';

https.get(url, (res) => {
  const path = 'v0-project.zip';
  const writeStream = fs.createWriteStream(path);
  res.pipe(writeStream);
  
  writeStream.on('finish', () => {
    writeStream.close();
    console.log('Download complete!');
  });
}).on('error', (err) => {
  console.error('Error:', err.message);
});
