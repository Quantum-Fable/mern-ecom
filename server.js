const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');  
const cors = require('cors');



 

mongoose.connect('mongodb+srv://megharoy064330_db_user:<megharoy064330_db_user2025>@cluster0.qhwa2rh.mongodb.net/').then(() => {
    console.log('MongoDB connected' );
}).catch(err  => {
    console.log(err)
});

const app = express();
const port = process.env.PORT || 5000;
a

app.use(
    cors({
       origin: 'http://localhost:5173/',
       methods: ['GET', 'POST', 'PUT', 'DELETE'],
       allowedHeaders: ['Content-Type', 
        'Authorization',
         'cache-control',
         'Expires',
         'Pragma',
       ],
         credentials: true
      
    })
);

    app.use(cookieParser());
    app.use(express.json());
    app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});