import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Home from './Pages/Home'
import Contact from './Pages/Contact'
import Login from './Authentication/Login'
import Register from './Authentication/Register'
import About from './Pages/About'
import Web from './Authentication/Web'
import Formhooks from './Hooks/Formhooks'
import Effect from './Hooks/Effect'
import FetchApi from "./Hooks/FetchApi"
import User from './Hooks/User'
import Reference from './Hooks/Reference'
import Memo from './Hooks/Memorize'
import Memorize from './Hooks/Memorize'


const App = () => {
  return (
<>
      
<BrowserRouter>

<Routes>
  
<Route path='/' element={<Home/>} />
<Route path='/contact' element={<Contact/>} />
<Route path='/login' element={<Login/>} />
<Route path='/register' element={<Register/>} />
<Route path='/about' element={<About/>} />
<Route path='/web'  element={<Web/>} />
<Route path='/hooks' element={<Formhooks/>} />
<Route path='/effect' element={<Effect/>} />
<Route path='/fetchapi' element={<FetchApi/>}  />
<Route path='/user/:id' element={<User/>}/>
<Route path='/reference' element={<Reference/>} />
<Route path='/memorize' element={<Memorize/>} />
</Routes>

</BrowserRouter>

</>
  )
}

export default App
