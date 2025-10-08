import { useState , useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Header from "../Header";
import { useNavigate } from 'react-router-dom';



function AddBookForm (){

  const [booktitle , setBookTitle] = useState('');
  const [year , setYear] = useState('');
  const [genre , setGenre] = useState('');
  const [authorid, setAuthorid] = useState('');
  const [author, setAuthor] = useState([]);
  const navigate = useNavigate();

  const handleSubmit = (event) =>{
        event.preventDefault();
        axios.post('http://localhost:8081/books' , {booktitle ,
                                                    year ,
                                                    genre, 
                                                    authorid: authorid
                                                   })
        .then(res => {
            navigate('/home');
        }).catch(err => console.log(err));
    }


     useEffect(() => {
        axios.get('http://localhost:8081/author')
        .then(res => setAuthor(res.data))
        .catch(err => console.log('Error fetching author:', err));
      }, []);

  return(
        <div className="d-flex vh-100 bg-primary justify-content-center align-items-center" >
            <div className="bg-white rounded w-50 p-3">
                <form onSubmit={handleSubmit}>
                    <h2>Add Book</h2>
                    <div className='mb-2'>
                        <label htmlFor="">BookTitle</label>
                        <input type="text" placeholder="Enter BookTitle" className='form-control'
                        onChange={e=> setBookTitle(e.target.value)}/>
                    </div>
                    <div className='mb-2'>
                        <label htmlFor="">Year</label>
                        <input type="number" placeholder="Year book was published" className='form-control'
                        onChange={e=> setYear(e.target.value)}/>
                    </div>
                    <div className='mb-2'>
                        <label htmlFor="">Genre</label>
                        <input type="text" placeholder="Enter Genre" className='form-control'
                        onChange={e=> setGenre(e.target.value)}/>
                    </div>
                    <div className='mb-2'>
                        <label htmlFor="">Author</label>
                             <select
                               className='form-select'
                                value={authorid}
                                onChange={e => setAuthorid(e.target.value)}
                                required
                             >
                    <option value="">Select an author</option>
                    {author.map(author => (
                        <option key={author.authorid} value={author.authorid}>
                        {author.name}
                        </option>
                         ))}
                        </select>
                     </div>
                    <button className='btn btn-success me-5'>Add Book</button>
                    <Link to='/home' className='btn btn-warning me-5'> Back </Link>
                    <Header/>
                </form>
            </div>
        </div>
    );
}

export default AddBookForm