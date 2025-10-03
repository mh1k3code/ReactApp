import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import Header from "./Header";

function Update (){
    const [name , setName] = useState('')
    const [phone , setPhone] = useState('')
    const [email , setEmail] = useState('')

    const {id} = useParams();
    const navigate = useNavigate();
    const handleSubmit = (event) =>{
        event.preventDefault();
        axios.put('http://localhost:8081/update/' + id , {name , phone , email})
        .then(res => {
            navigate('/home');
        }).catch(err => console.log(err));
    }

    return(
        <div className="d-flex vh-100 bg-primary justify-content-center align-items-center" >
            <div className="bg-white rounded w-50 p-3">
                <form onSubmit={handleSubmit}>
                    <h2>Update User</h2>
                    <div className='mb-2'>
                        <label htmlFor="">Name</label>
                        <input type="text" placeholder="Update Name" className='form-control'
                        onChange={e=> setName(e.target.value)}/>
                    </div>
                    <div className='mb-2'>
                        <label htmlFor="">PhoneNumber</label>
                        <input type="text" placeholder="Update Phone Number" className='form-control'
                        onChange={e=> setPhone(e.target.value)}/>
                    </div>
                    <div className='mb-2'>
                        <label htmlFor="">Email</label>
                        <input type="text" placeholder="Update Email" className='form-control'
                        onChange={e=> setEmail(e.target.value)}/>
                    </div>
                    <button className='btn btn-success me-5'>Update User</button>
                    <Link to='/home' className='btn btn-warning me-5'>Back</Link>
                    <Header/>
                </form>
            </div>
        </div>
    );
}

export default Update
