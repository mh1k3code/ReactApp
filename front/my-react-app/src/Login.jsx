import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Login (){

    const [username , setUsername] = useState('');
    const [password , setPassword] = useState('');
    const navigate = useNavigate();

    async function handleSubmit (event){
        event.preventDefault();
        try{
        const res = await axios.post('http://localhost:8081/login', {username , password});
         if (res.data.success) {
        navigate('/home'); // ✅ Redirect to home page
      }
    } catch (err) {
      console.log('Failed to log in please try again')
      alert('Login failed');
    }

    }

    return(<div className="d-flex justify-content-center align-items-center bg-primary vh-100">
        <div className="p-3 bg-white w-25">
         <form onSubmit={handleSubmit}>
                    <h2>Please Login !!!</h2>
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
      <button className='btn btn-success me-5' type="submit">Login</button>
      <Link to='register' className='btn btn-warning'> Register</Link>
    </form>


        </div>
    </div>);
}

export default Login 