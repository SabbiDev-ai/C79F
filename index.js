const express = require('express')
const mongoose = require('mongoose')
const User = require('./model/userSchema')

const app = express()
const port = 3000

app.use(express.json())

mongoose.connect('mongodb+srv://mern2407:Sabbi123@kingsabbidev.2g2hxra.mongodb.net/users?appName=KingSabbiDev')
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err))

app.post('/user', async (req, res) => {
  try {
    const { name, email, password } = req.body

    const user = new User({ name, email, password })
    await user.save()

    res.send('User saved successfully')
  } catch (error) {
    res.status(500).send('Error saving user')
  }
})

app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})
