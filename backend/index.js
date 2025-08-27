import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import chatbotRouter from './routes/chatbot.route.js';
import cors from 'cors';


dotenv.config();    
const app = express()

//middleware
app.use(express.json());
app.use(cors());

const port = process.env.PORT || 3000

//Database connection
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Connected to MongoDB")
}).catch((error)=>{
    console.log("Error connecting to MongoDB:", error)
})

//Defining Routes
app.use("/bot/v1",chatbotRouter);

app.listen(port, () => {
  console.log(`Server is Running on port ${port}`)
})
