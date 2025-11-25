import React from 'react'
import { useParams } from 'react-router-dom';
import { useState } from 'react';

const Mealinfo = () => {
    const {mealid} = useParams();
    const [info, setInfo] = useState()
    console.log(mealid);
      
   const getinfo = async () => {
    const get = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealid}`);
    const jsonData = await get.json();
    console.log(jsonData.meals[0]);
    setInfo(jsonData.meals[0])
   }
    if(info != ""){
        getinfo()
    }
  return (
        <div>
             {
      !info ? "Data Not Found" :  <div className='mealinfo'>
      <img src={info.strMealThumb} className='logo'/>
      <div>
           <button className='logo2'>{info.strMeal}</button>
   </div>
      <div className='info'>
          <h1 className='recipe-detail'>Recipe Detail</h1>
          <h3 className='intro'>Instruction's</h3>
          <p className='ingredent'>{info.strInstructions}</p>
       
      </div>
     
  </div>
   
    }
        </div>
   
  )
}

export default Mealinfo
