require('dotenv').config();
const express = require('express');
const cors = require('cors');
const contactRouter = require('./routes/contact');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/contact', contactRouter);

app.get('/', (req,res) => res.send({ ok: true, service: "DevOps Portfolio Backend" }));

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server listening on port ${port}`));