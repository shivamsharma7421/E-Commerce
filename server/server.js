const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const cors = require('cors');

//create a database connection -> u can also 
//create a separate file for this and then import/use that file

mongoose.connect('mongodb+srv://shivamsharma7421:Sharma@Atlas07@e-commerce.smdv9ti.mongodb.net/').then(() => {console.log('Database connected successfully')}).catch((err) => {console.log('Database connection failed',err)})

const app = express()
const port = process.env.PORT || 5000;

app.use(
    cors({})
)