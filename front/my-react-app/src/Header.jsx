import { Link } from "react-router-dom";

function Header (){
    return (
        <>
         <Link to="/" className="btn btn-danger"> Logout</Link>
        </>
        
    );
}

export default Header