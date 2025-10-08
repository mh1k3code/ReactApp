import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import Header from "./Header";

function Create (){
    const [name , setName] = useState('')
    const [phone , setPhone] = useState('')
    const [email , setEmail] = useState('')
    const [bookTitle , setBookTitle] = useState('')
    const navigate = useNavigate();
    const handleSubmit = (event) =>{
        event.preventDefault();
        axios.post('http://localhost:8081/create' , {name , phone , email, bookTitle})
        .then(res => {
            navigate('/home');
        }).catch(err => console.log(err));
    }

    return(
        <div className="d-flex vh-100 bg-primary justify-content-center align-items-center" >
            <div className="bg-white rounded w-50 p-3">
                <form onSubmit={handleSubmit}>
                    <h2>Add User</h2>
                    <div className='mb-2'>
                        <label htmlFor="">Name</label>
                        <input type="text" placeholder="Enter Name" className='form-control'
                        onChange={e=> setName(e.target.value)}/>
                    </div>
                    <div className='mb-2'>
                        <label htmlFor="">PhoneNumber</label>
                        <input type="text" placeholder="Phone Number" className='form-control'
                        onChange={e=> setPhone(e.target.value)}/>
                    </div>
                    <div className='mb-2'>
                        <label htmlFor="">Email</label>
                        <input type="text" placeholder="Email" className='form-control'
                        onChange={e=> setEmail(e.target.value)}/>
                    </div>
                    <button className='btn btn-success me-5'>Add User</button>
                    <Link to='/home' className='btn btn-warning me-5'> Back </Link>
                    <Header/>
                </form>
            </div>
        </div>
    );
}

export default Create