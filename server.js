const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config({ path: './config.env' });

const app = express();
app.use(express.json());


const academyRoutes = require('./routes/academyRoutes');
const courseRoutes = require('./routes/courseRoutes');

app.use('/api/academies', academyRoutes);
app.use('/api/courses', courseRoutes);


mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('DB connected'))
.catch(err => console.log(err));

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});

app.get('/test', (req, res) => {
  res.send('Zdravo, pozdrav!');
});