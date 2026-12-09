  import { faStar } from '@fortawesome/free-regular-svg-icons'
  import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
  import React, { useEffect, useState } from 'react'
  import Header from '../Components/Header'
  import { Link, useParams } from 'react-router-dom'
  import { useDispatch, useSelector } from 'react-redux'
  import Swal from 'sweetalert2'
  import { addToWhishList} from '../Redux/slices/whishlistSlice'
import { addToCart } from '../Redux/slices/cartSlice'
  


  function View() {
    const {id} = useParams()
    console.log(id);
    const {allProducts}= useSelector(state=>state.productReducer) 
    console.log(allProducts);
    const [product,setProduct] = useState([])
    useEffect(()=>{
      setProduct(allProducts.find(product=>product.id==id))
    },[])
    const dispatch =useDispatch()

    const userWhishlist = useSelector(state=>state.whishlistReducer)

    const userCart = useSelector(state=>state.cartReducer)

    const handlewhishList = ()=>{
      const existingProduct = userWhishlist?.find(item=>item?.id==product?.id)
      if(existingProduct){
          Swal.fire({
            title:"Product  Exist",
            text:"Product already Exist in cart",
            icon:'warning',
            confirmButtonText:"ok"

          })
      }else{
        dispatch(addToWhishList(product))
        console.log(userWhishlist);
        
      }
    }

    const handleCart = ()=>{
      //check product already exist in the cart 
      const existingProduct = userCart?.find(item=>item?.id==product?.id)
      dispatch(addToCart(product)) 
      Swal.fire({
        title:"Successfull",
        text:existingProduct?`${product.title} Price and quantity is incremented`:`${product.title} is added to the cart`,
        icon:"success",
        confirmButtonText:"OK"
      })     
    }
    
    
    

    return (

  <>
    <Header/>
        <div className=' container my-5'>
          <div className='row align-items-center'>
            <div className='col-lg-6 mt-5 text-center'>
            <img  className='img-fluid ' src={product?.thumbnail} alt="no image" />
            <div className='d-flex gap-3 mt-4 justify-content-evenly '>
              <button onClick={handlewhishList} className='btn btn-info'>ADD TO WHISHLIST</button>
                <button onClick={handleCart}  to={"/cart"}className='btn btn-success'>ADD TO CART</button>
            </div>
            </div>
            <div className='col-lg-6 d-flex flex-column gap-1 my-5'>
              <h2 className='fw-bold'>{product?.title}</h2>
              <h3 className='fw-bold'>price : {product?.price}</h3>
              <h4 className='fw-bold'>Brand : {product?.brand}</h4>
              <h4 className='fw-bold'>Category : {product?.category}</h4>
              <h4 className='fw-bold'>Description : {product?.description}</h4>

              <h5 className='fw-bold'>Client reviews : </h5>
              {
                product?.reviews?.map((review,index)=>(
                  <div key={index} className='border rounded-3 p-2 ps-4 shadow'>
                <p><span className='fw-bold'>Name : {review?.reviewerName}   </span>  { review?.comment} </p>
                <p>Rating :{review.rating} <FontAwesomeIcon icon={faStar} className="text-warning" /></p>
              </div>
                  
                ))
              }
              
            </div>
          </div>
        </div>
        
  </>
    )
  }

  export default View
