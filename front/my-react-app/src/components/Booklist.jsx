
import { useState , useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import axios from "axios";

function Booklist (){

   const [data , setData] = useState([]);

  useEffect(() => {
  axios.get('http://localhost:8081/books')
    .then(res => setData(res.data))
    .catch(err => console.log(err));
}, []); // ✅ Add this empty array to run only once on mount

    const navigate = useNavigate();

  return( 
        <div className="d-flex justify-content-center align-items-center bg-dark vh-100" >
            <div className="bg-white rounded w-50 p-3">
                <h2>Books Available</h2>
                <table className="table">
                <thead>
                    <tr>
                        <th>Author</th>
                        <th>BookTitle</th>
                        <th>Year</th>
                        <th>Genre</th> 
                    </tr>
                </thead>
                <tbody>
                    {data.map((d, i)=>(
                        <tr>
                            <td>{d.authorid}</td>
                            <td>{d.booktitle}</td>
                            <td>{d.year}</td>
                            <td>{d.genre}</td>

                        </tr>
                    ))}
                </tbody>
                </table>

            </div>

        </div>
     );
}

export default Booklist