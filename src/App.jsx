import React from 'react'
import Fastpage from './component/Fastpage'
import Secondpage from './component/Secondpage'
import {Routes,Route} from 'react-router-dom'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Fastpage/>}/>
         <Route path='/Secondpage' element={<Secondpage/>}/>

      </Routes>
    </div>
  )
}

export default App;
