import React, {useState} from 'react'
import Mealcards from './Mealcards'

import video1 from './videoplayback.mp4'

const Mainpage = () => {
  const [data,setData] =useState();
  const [search, setSearch] = useState("");
  const [msg, setMsg] = useState("")
  const HandleInput = (event) => {
     setSearch(event.target.value)
  }
  const myfun = async () => {
      if(search == ""){
        // setMsg("Please Enter Something")
        setMsg(<p className="error-message">Please Enter Something</p>);
      } else {
        const get= await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)
    const jsonData = await get.json()
    
    
    setData(jsonData.meals)
    setMsg("")
      }
    
    // console.log(jsonData.meals);
  }
  // console.log(data);
  
  
  return (
  <div>
     <h1 className='app-name'>My food Recipe</h1>
     <div> <div className='container'></div>
     <div className='first'>
     <div className='searchBar'></div>
       <input className='searchbar2'type='text' placeholder='Enter Dishes' onChange={HandleInput}/>
       <button className='searchbtn' onClick={myfun}>Search</button>
       <h4>{msg}</h4>
       <div>
          <Mealcards detail={data}/>
          </div>
          </div>
          <div className='new-img'>
          <img src="download.jpg" alt="biryani" />
        <img src="images.jpg" alt="cake" />
        <img src="roast chicken.jpg" alt="roast chicken" />
        </div>
        <div className='second-img'>
        <img src="Burger.jpg" alt="burger" />
        <img src="fries.jpg" alt="fries" />
        <img src="pizza.jpg" alt="pizza" />
        </div>
         
          
         
          {/* <video src={video1} controls muteds className='video1'></video> */}

       
       </div> 
      
       </div>
  )
}

export default Mainpage