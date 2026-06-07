import express from 'express';

const app = express();
const PORT = 3002;

// This handles localhost:3002/
app.get('/home', (req, res) => {
  console.log("New Request to Root");
  res.send('Hello World!');
});

// ADD THIS: This handles localhost:3002/home
app.get('/home', (req, res) => {
  console.log("New Request to Home");
  res.send('Welcome to the Home Page!');
});
  
app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`);
});