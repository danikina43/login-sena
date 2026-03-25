const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const routes = require('./routes/auth');
app.use('/api', routes);

app.listen(3000, () => {
    console.log("Servidor en http://localhost:3000");
});