// HTTPS development server for PWA testing
const { createServer } = require('https');
const { parse } = require('url');
const next = require('next');
const fs = require('fs');
const path = require('path');

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = 3001; // Use different port for HTTPS

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

// Check if certificates exist
const certPath = path.join(__dirname, '..', 'localhost+2.pem');
const keyPath = path.join(__dirname, '..', 'localhost+2-key.pem');

if (!fs.existsSync(certPath) || !fs.existsSync(keyPath)) {
  console.log('🔒 HTTPS certificates not found!');
  console.log('');
  console.log('To set up HTTPS for PWA testing:');
  console.log('1. Install mkcert: https://github.com/FiloSottile/mkcert');
  console.log('2. Run: mkcert -install');
  console.log('3. Run: mkcert localhost 127.0.0.1 ::1');
  console.log('4. Move the generated files to your project root');
  console.log('5. Run this script again');
  console.log('');
  console.log('Or use the HTTP version for basic testing:');
  console.log('npm run dev');
  process.exit(1);
}

app.prepare().then(() => {
  const httpsOptions = {
    key: fs.readFileSync(keyPath),
    cert: fs.readFileSync(certPath),
  };

  createServer(httpsOptions, async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true);
      await handle(req, res, parsedUrl);
    } catch (err) {
      console.error('Error occurred handling', req.url, err);
      res.statusCode = 500;
      res.end('internal server error');
    }
  })
    .once('error', (err) => {
      console.error(err);
      process.exit(1);
    })
    .listen(port, () => {
      console.log(`🚀 Ready on https://${hostname}:${port}`);
      console.log('');
      console.log('✅ PWA features should now work:');
      console.log('   - Install prompt will appear');
      console.log('   - Push notifications will work');
      console.log('   - Full PWA experience');
      console.log('');
      console.log('🔍 Check the debug panel for updated status');
    });
});
