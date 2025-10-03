
import Create from './Create';
import Home from './Home';
import Update from './Update';
import {BrowserRouter , Routes , Route} from 'react-router-dom';
import Login from './Login';

function App() {
  return(<>
  <BrowserRouter>
  <Routes>
    <Route path='/' element={<Login />} />
    <Route path='/home' element={<Home/>}></Route>
    <Route path='/create' element={<Create/>}></Route>
    <Route path='/update/:id' element={<Update/>}></Route>
  </Routes>
  
  </BrowserRouter>
  
  </>)
}
export default App
