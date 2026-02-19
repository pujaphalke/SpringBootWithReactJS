import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";


function ViewProduct()
{
    const[products,setProducts]=useState([]);
   

    function showProducts()
    {
        axios.get("http://localhost:3000/products").then(res=>{
            console.log(res.data);
            setProducts(res.data);
            }).catch(error=>{
                console.log(error);
                
            })
    }

    useEffect(showProducts,[]);

    function deleteData(id)
    {
        axios.delete(`http://localhost:3000/products/${id}`).then(res=>{
                if(res.status==200)
                {
                  alert("Product Deleted.");
                  showProducts();
                }
        }).catch(error=>{
            console.log(error);
            
        })
    }

    return (
        <>
        <div className="container w-75">
            <div className="card ">
                <div className="cardbody" style={{backgroundColor:'#b3c5e9ff',borderRadius:'10px'}}>
                    <div className="d-flex justify-content-center text-center">
                 <table className="table table-bordered rounded mx-5 my-2 w-75">
                    <thead>
                        <tr>
                            <th>Id</th>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Category</th>
                            <th>IsAvailable</th>
                            <th>Image</th>
                            <th colSpan={2}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                        products.map((p,index)=>{
                            return <tr key={index}>
                                <td>{index+1}</td>
                                <td>{p.productName}</td>
                                <td>{p.productPrice}</td>
                                <td>{p.productCategory}</td>
                                <td><input type="checkbox"  defaultChecked={p.isAvailable}/></td>
                                 <td><img src={`data:image/jpg;base64,${p.productImage}`} alt={p.productName} style={{width:'150px',height:'100px'}}></img></td>
                                <td><button className="btn btn-danger" onClick={()=>deleteData(p.id)}> <i className="bi bi-trash"></i> </button> </td>
                                <td><Link className="btn btn-info" to={`/editproduct/${p.id}`}>edit</Link></td>
                            </tr>
                        })
                        }
                    </tbody>
                 </table>

                 </div>
                </div>
             </div>
          </div>
        </>
    )
}
export default ViewProduct;