import axios from "axios";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form"
import { useNavigate, useParams } from "react-router-dom";


function EditProduct()
{
    const{register,handleSubmit,reset,setValue}=useForm();
     const {id}=useParams();
     const navigate=useNavigate();
     const[viewimage, setViewimage]=useState(null);

    function updateProduct(p)
    {
        // alert("data updated.");
         const formData = new FormData();
        
          formData.append('id',p.id);
        formData.append('productName', p.productName);
        formData.append('productPrice',p.productPrice);
        formData.append('productCategory', p.productCategory);
        formData.append('isAvailable', p.isAvailable);
        formData.append('productImage',p.productImage[0]);

        axios.put(`http://localhost:3000/products/${p.id}`, formData).then(res=>{
          
           console.log(res.status);
           
            alert("product Updated");
              navigate('/viewproduct');
        
        
        }).catch(error=>console.log(error)
        )
       
        
    }

    function getEditedData()
    {
        axios.get(`http://localhost:3000/products/${id}`).then(res=>{
            console.log(res.data);
         if(res.status==200)
         {
             for(let product in res.data)
            {
                if(product==='productImage')
                {
                 setViewimage(`data:image/jpg;base64,${res.data[product]}`)
                }
                setValue(product, res.data[product]);
            }
            
         }}).catch(error=>{
            console.log(error);})
    }

     const imageHandle=(e)=>{
     let i = e.target.files[0];
     
    alert("image changing");
    if(i)
    {
      console.log(i);
      setViewimage(URL.createObjectURL(i));
      setValue('productImage',i.target.files[0]);
   }
   }



    useEffect(getEditedData,[]);

    return(
        <>
      <div className="section vh-100 " style={{backgroundColor:'#FFF8DC'}}>  
     <div className="container w-50 ">
        <div className="card ">
            <div className="card-body  " style={{backgroundColor:'#6495ED',borderRadius:'10px'}}>
                <h1 className="card-title text-center mb-5">Edit Product</h1>
                <form onSubmit={handleSubmit(updateProduct)} >
                 
                 <div className="d-flex justify-content-center mb-3">
                    <label className=" fw-bold d-inline-block w-25" htmlFor="name">Product Name:</label>
                    <input type="text" id="name" {...register("productName")}  className="form-control d-inline-block w-55"  />
                 </div>
                  <div className="d-flex justify-content-center mb-3">
                    <label className=" fw-bold d-inline-block w-25" htmlFor="price">Product Price:</label>
                    <input type="text" id="price" {...register("productPrice")} className="form-control d-inline-block w-55" />
                 </div>
                  <div className="d-flex justify-content-center mb-3">
                    <label className=" fw-bold d-inline-block w-25" htmlFor="category">Product Category:</label>
                    <input type="text" id="category" {...register("productCategory")}  className="form-control d-inline-block w-55"  />
                 </div>
                  <div className="d-flex justify-content-center mb-3">
                    <label className=" fw-bold d-inline-block w-25" htmlFor="image">Product Image:</label>
                    <input type="file" onChange={imageHandle} id="image" {...register("productImage")}  className="form-control d-inline-block w-55"  />
                 </div>
                 <img src={viewimage} alt='hi' style= {{width:'150px',height:'100px'}}></img>

                  <div className="d-flex justify-content-center mb-3">
                    <label className=" form-check-lable fw-bold" htmlFor="isAvailable">isAvailable</label>
                    <input type="checkbox" id="isAvailable" {...register("isAvailable")}  className="form-check-input"  />
                 </div>
                 <div className="d-flex justify-content-center mb-3">
                    <button type="submit" className="btn btn-success me-2">Update</button>
                 </div>

                </form>

            </div>
        </div>
     </div>
    </div>   
        
        </>
    )
}

export default EditProduct