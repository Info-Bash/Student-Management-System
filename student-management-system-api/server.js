import dotenv from 'dotenv'
import express from 'express';
import connectToDB from './database/db.js';
import studentRouter from './routes/student-MS-routes.js'
dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

//connect to DB
connectToDB();

// middlewear
app.use(express.json());

app.use('/api/student/ms', studentRouter)

app.listen(PORT , ()=>{
  console.log(`Server is now running on port:${PORT}`);
})