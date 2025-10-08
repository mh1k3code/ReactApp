import { useEffect } from "react";
import axios from 'axios';
import { useState } from "react";
import { Link, useNavigate } from 'react-router-dom';


function Home (){

    const [data , setData] = useState([]);
    const [author , setAuthor] = useState('');

  useEffect(() => {
  axios.get('http://localhost:8081/author')
    .then(res => {
      console.log('Authors:', res.data); // 👀 Check if authorid exists
      setData(res.data);
    })
    .catch(err => console.log(err));
}, []); // ✅ Add this empty array to run only once on mount

    const navigate = useNavigate();



const handleDelete = (authorid) => {
  axios.delete(`http://localhost:8081/author/${authorid}`)
    .then(res => {
      console.log(res.data);
      // Re-fetch authors after deletion
      axios.get('http://localhost:8081/author')
        .then(res => setData(res.data)) // assuming setData is your state setter
        .catch(err => console.error('Refresh failed:', err));
    })
    .catch(err => console.error('Delete failed:', err));
};


    return( 
        <div className="d-flex justify-content-center align-items-center bg-dark vh-100" >
            <div className="bg-white rounded w-50 p-3">
                <h2>My Crud App</h2>
                <Link to="/create" className="btn btn-success me-5">Add + </Link>
                <Link to="/bookadd" className="btn btn-success me-5">Book + </Link>
                <Link to="/booklist" className="btn btn-success me-5">Books </Link>
                <table className="table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Action</th>
                        
                    </tr>
                </thead>
                <tbody>
                    {data.map((d, i)=>(
                        <tr>
                            <td>{d.name}</td>
                            <td>{d.phone}</td>
                            <td>{d.email}</td>
                            <td>
                                <Link to={`/update/${d.authorid}`} className="btn btn-sm btn-primary">Update</Link>
                              <button onClick={() => handleDelete(d.authorid)} className="btn btn-sm btn-danger">
                                 Delete
                              </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
                </table>

            </div>

        </div>
     );
}

export default Home