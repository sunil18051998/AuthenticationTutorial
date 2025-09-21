const express = require('express');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const sessionMiddleware = require('./middleware/session');
const profileroutes = require('./routes/profile');


const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(sessionMiddleware);

app.use('/api/auth', authRoutes);   
app.use('/api/profile', profileroutes);


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});