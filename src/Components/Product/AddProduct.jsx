import axios from "axios";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";


function AddProduct()
{
    const{register,handleSubmit,reset}=useForm();
    const navigate=useNavigate();

    function saveProduct(p)
    {
        const pdetails={
            productName: p.productName,
            productPrice: p.productPrice,
            productCategory:  p.productCategory,
            isAvailable: p.isAvailable
        }
        const formData = new FormData();

        // formData.append('productName', p.productName);
        // formData.append('productPrice',p.productPrice);
        // formData.append('productCategory', p.productCategory);
        // formData.append('isAvailable', p.isAvailable);
        formData.append('data', JSON.stringify(pdetails));
        formData.append('productImage',p.productImage[0]);

      axios.post("http://localhost:3000/products",formData).then(res=>{
            if(res.status==201)
            {
                alert("Product Added....");
                reset(); 
                navigate('/viewproduct')
            }
      }).catch(error=>console.log(error))
      
    }


    return (
        <>
         <div className="section vh-100 " style={{backgroundColor:'#FFF8DC'}}>  
     <div className="container w-50 ">
        <div className="card ">
            <div className="card-body  " style={{backgroundColor:'#6495ED',borderRadius:'10px'}}>
                <h1 className="card-title text-center mb-5">Add Products</h1>
                <form onSubmit={handleSubmit(saveProduct)} >
                 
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
                    <input type="file" id="image" {...register("productImage")}  className="form-control d-inline-block w-55"  />
                 </div>
                  <div className="d-flex justify-content-center mb-3">
                    <label className=" form-check-lable fw-bold" htmlFor="isAvailable">isAvailable</label>
                    <input type="checkbox" id="isAvailable" {...register("isAvailable")}  className="form-check-input"  />
                 </div>
                 
                 <div className="d-flex justify-content-center mb-3">
                    <button type="submit" className="btn btn-success me-2">Save</button>
                 </div>

                </form>

            </div>
        </div>
     </div>
    </div> 
        </>
    )
}
export default AddProduct;