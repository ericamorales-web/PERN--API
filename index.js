const express = require('express')

const path = require('path')

const db = require('../queries')

const app = express()

//Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

//host react app as static files
app.use(express.static(path.resolve(__dirname, './client/build')))

const PORT = 9001

//Routes
app.get('/', (req, res) => {
    // we''ll do some stuff here
    res.sendFile(path.resolve(__dirname, './client/build', 'index.html'))
})


//CRUD
//CREATE - add data from db
//READ - get data from db
//UPDATE - update data from db
//DELETE - remove data from db

app.get('/links', db.getLinks)
app.post('/new', db.createLink)


//Starting Express on our PORT
app.listen(PORT, () =>{
    console.log(`The app is running on port ${PORT}.`)
})