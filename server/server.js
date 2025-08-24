const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const cors = require('cors');

//create a database connection -> u can also 
//create a separate file for this and then import/use that file

mongoose.connect('mongodb+srv://shivamsharma7421:Sharma07Atlas@e-commerce.smdv9ti.mongodb.net/').then(() => {console.log('Database connected successfully')}).catch((err) => {console.log('Database connection failed',err)})

const app = express()
const PORT = process.env.PORT || 5000;

app.use(
    cors({
        origin : 'http://localhost:5173/',
        methods : ['GET','POST','DELETE','PUT'],
        allowedHeaders : [
            "Content-type",
            'Authorization',
            'Cache-control',
            'Expires',
            'Pragma'
        ],
        credentials : true
    })
)

app.use(cookieParser());
app.use(express.json());


app.listen(PORT, ()=> console.log(`server is now running on port ${PORT}`))