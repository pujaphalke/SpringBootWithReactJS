import { Link } from "react-router-dom";

function Header()
{
    return (
        <>
        
           
    <div className="bg-dark d-flex p-3  justify-content-between">
         <h1 className="text-warning">StoreApp</h1>
         <div>
     <Link className="btn btn-warning me-3" to={'addproduct'} >AddProduct</Link>   
      <Link className="btn btn-warning me-3" to={'viewproduct'}>ViewProduct</Link> 
       <Link className="btn btn-warning me-3" >Logout</Link>     
        
        </div>  
        </div> 
        </>
    )
}
export default Header;