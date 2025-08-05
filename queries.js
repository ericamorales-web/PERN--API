// Connect to Postgres using the node- postgres package

const POOL = require('pg').Pool

const pool = new POOL({
    user: 'me',
    host: 'localhost',
    database: 'favlinks',
    password: 'password',
    port: 5432
})

//Create all the functions that will be our request handlers in our expres server

const createLink = (request, response) => {
    //take the data the user passes us and insert it into our table
    const name = request.body.name
    const URL = request.body.URL

    pool.query('INSERT INTO link (name, URL) VALUES ($1, $2)', [name,URL], (error, results)=>{
        if(error){
            throw error
        }
        response.status(201).send(`Link added with ID: ${results.insertId}`)
    })
}




//Read function , Read method
//status 200 - sucessful request
//Get all the data from db

const getLinks = (request, response) => {
    //get back all the data currently in the database
    pool.query('SELECT * FROM links ORDER By id ASC', (error, result) => {
        if(error){
            throw error;
        }
        response.status(200).json(result.rows)
    })
}

//Update link in the db



//Delete link in the db



module.exports = {
    getLinks,
}