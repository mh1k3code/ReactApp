import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";


function Register (){

    const [username , setUsername] = useState('');
    const [password , setPassword] = useState('');
    const navigate = useNavigate();
    const handleSubmit = (event) =>{
        event.preventDefault();
        axios.post('http://localhost:8081/users' , {username , password})
        .then(res => {
            navigate('/');
        }).catch(err => console.log(err));
    }
  
    return(
        <div className="d-flex vh-100 bg-primary justify-content-center align-items-center" >
            <div className="bg-white rounded w-50 p-3">
                <form onSubmit={handleSubmit}>
                    <h2>Register please !!</h2>
                    <div className='mb-2'>
                        <label htmlFor="">Username</label>
                        <input type="text" placeholder="Enter Username" className='form-control'
                        onChange={e=> setUsername(e.target.value)}/>
                    </div>
                    <div className='mb-2'>
                        <label htmlFor="">Password</label>
                        <input type="text" placeholder="Password" className='form-control'
                        onChange={e=> setPassword(e.target.value)}/>
                    </div>
                    <button className='btn btn-success me-5'>Register</button>
                </form>
            </div>
        </div>
    );
}

export default Register