import { useEffect, useState } from 'react'
// import Table from './Table';
// import Form from './Form';

const LinkContainer = (props) => {
  const fetchLinks = async () =>{
    /*
            TODO - fetch data from db for table
        */
       try{
        let response = await fetch('/links')
        console.log(response)
        let data = await response.json()
        console.log(data)
       } catch (error){
        console.log(error)
       }
  }

  const postLink = async () => {
    let testLink = {
      name: "Testing",
      URL: "test.com"
    }

    try{
      let response = await fetch('/new', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(testLink) 
      })
      console.log(response)
      let message = await response.text()  
      console.log(message)
    } catch (error){
      console.log(error)  
    }
  }



  useEffect(() => {
    //fetchLinks()
    postLink()
  }, [])




  const handleRemove = (index) => {
    /*
            TODO - Create logic for setting the state to filter array and remove favLink at index
        */
  }

  const handleSubmit = (favLink) => {
    /*
            TODO - Create logic to set state and add new favLink to favLinks array in state
        */
  }

  return (
    <div className="container">
      <h1>My Favorite Links</h1>
      <p>Add a new url with a name and link to the table.</p>
      {/*TODO - Add Table Component */}

      <br />

      <h3>Add New</h3>
      {/*TODO - Add Form Component */}
    </div>
  )
}

export default LinkContainer
