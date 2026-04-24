const express = require('express');
const morgan = require('morgan')
const multer = require('multer')
const uploadFile = require('./services/storage.service')
const postModel = require('./models/db.model')
const authRoutes = require('./routes/auth.routes')
const cors = require('cors')
const cookieParser = require('cookie-parser')

const app = express();
app.use(cors({
    origin: 'http://localhost:5173', // your frontend URL
    credentials: true
}));
app.use(express.json())
app.use(cookieParser())
app.use(morgan('dev'))
app.use('/api/auth',authRoutes)


const upload = multer({storage:multer.memoryStorage()})


app.post('/create-post',upload.single('image'), async(req,res)=>{
    console.log(req.body)
    console.log(req.file)

    const result = await uploadFile(req.file.buffer)
    const post = await postModel.create({
        image: result.url,
        caption: req.body.caption
    })
    return res.status(201).json({
        message:"Post created successfully",
        post
    })
    console.log(result)
})

app.get('/posts', async(req,res)=>{
    const posts = await postModel.find()

    return res.status(200).json({
        message:"Post fteched successfully",
        posts
    })
})

module.exports = app;