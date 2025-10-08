
import Create from './Create';
import Home from './Home';
import Update from './Update';
import {BrowserRouter , Routes , Route} from 'react-router-dom';
import Login from './Login';
import AddBookForm from './components/AddBookForm';
import BookList from './components/Booklist';
import Register from './Register';

function App() {
  return(<>
  <BrowserRouter>
  <Routes>
    <Route path='/' element={<Login />} />
    <Route path='/home' element={<Home/>}></Route>
    <Route path='/create' element={<Create/>}></Route>
    <Route path='/update/:id' element={<Update/>}></Route>
    <Route path='/bookadd' element={<AddBookForm/>}></Route>
    <Route path="/booklist" element={<BookList/>}></Route>
    <Route path='/register' element={<Register/>}></Route>

  </Routes>
  
  </BrowserRouter>
  
  </>)
}
export default App
