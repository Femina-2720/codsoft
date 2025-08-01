const express =require('express');
const mongoose =require('mongoose');
const cors =require('cors');
const session =require('express-session');
const authRoutes = require('./routes/authRoutes');
require('dotenv').config();
const app =express();
const quizRoutes =require('./routes/api/quizRoutes');
const PORT = process.env.PORT || 3001;

app.use(express.json());

app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));

mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/Thedata2" ,{
 
})
  .then(() => console.log("MongoDb was connected"))
  .catch(error => console.log("MongoDB connection error:",error));

app.use(session({
secret:process.env.SESSION_SECRET || 'c97c80ff37c621024aac555a61bca2c6d1555327825024f7896bf13b80ecb0e0c2664916b60c4c00f9575527cc314e6c3aecb48cb3e58553de88bccca99620fc', 
resave: false,
saveUninitialized: false,
cookie: {
secure:false, 
httpOnly: true,
sameSite: 'lax' ,
maxAge: 1000 * 60 * 60 * 24
}
}));

app.use('/',authRoutes);
app.use('/api/quizzes' ,quizRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
