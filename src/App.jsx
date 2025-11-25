import React from 'react'
import Mainpage from './component/Mainpage'
import './index.css'
import { Route, Routes } from 'react-router-dom';
import Mealinfo from './component/Mealinfo';
import './App.css'

function App() {
  return (
        <div className='app-color'>
      <Routes>
        <Route path='/' element={<Mainpage/>}/>
        <Route path='/:mealid' element={<Mealinfo/>}/>
      </Routes>
     
    </div>
 
  
  );

}

export default App;
