import { faX } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Header from '../Components/Header'
import { useDispatch, useSelector } from 'react-redux'
import { decrementCart, emptyCart, incrementCart, removeFromcart } from '../Redux/slices/cartSlice'
import Swal from 'sweetalert2'


function Cart() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const userCart = useSelector(state=>state.cartReducer)
  const [cartTotal,setCartTotal] = useState(0)
  useEffect(()=>{
    setCartTotal(userCart?.reduce((curr,next)=>curr+next.totalPrice,0))
  },[userCart])

  const handleDecrementCart = (item)=>{
    if(item.quantity>1){
      dispatch(decrementCart(item.id))
    }
    else{
      dispatch(removeFromcart(item.id))
    }

  }
  const handleCheckOut = ()=>{
    dispatch(emptyCart()) 
    Swal.fire({
      title:"Successfull",
      text:'You purchased successfully!',
      icon:'success'
    })  
    navigate("/") 
  }
 
  
  return (
<>
      <Header/>
      <div className='container m-4'>
        <h1 className=' pt-5 text-primary fw-bolder mb-4'>Users Cart </h1>{
        userCart?.length>0? 
        <>
        
        <div className='row '>
          <div className="col-lg-8 border shadow">
            <table className='table mt-3'>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Product</th>
                  <th>Image</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>...</th>
                </tr>
              </thead>
              <tbody>
                {
                  userCart.map((product,index)=>(
                    <tr key={product?.id}>
                  <td>{index+1}</td>
                  <td>{product?.title}</td>
                  <td><img width={"50px"} height={"50px"} src={product?.thumbnail} alt="product" /></td>
                  <td>
                    <div className='d-flex '>
                      <button onClick={()=>handleDecrementCart(product)} className='btn fs-3 fw-bold'>-</button>
                      <input type="text"  value={product?.quantity} style={{ width: "50px" }} className='form-control' readOnly />
                      <button onClick={()=>dispatch(incrementCart(product?.id))} className='btn fs-3 fw-bold'>+</button>
                    </div>
                  </td>
                  <td>{product?.totalPrice}</td>
                  <td><FontAwesomeIcon onClick={()=>dispatch(removeFromcart(product.id))} icon={faX} className='text-danger fw-bold fs-3' /></td>
                </tr>
                  ))
                }
              </tbody>
            </table>
            <div className='float-end mb-3'>
              <button onClick={()=>dispatch(emptyCart())} className='btn btn-danger me-3'>EMPTY CART</button>
              <Link to={"/"} className='btn btn-info'>SHOP MORE</Link>
            </div>
          </div>
          <div className="col-lg-4 ">
            <div className='shadow border rounded p-5 text-center '>
              <h3>Total Amount : <span className='text-danger'>{cartTotal}</span></h3>
              <hr />
              <button onClick={handleCheckOut} className='btn btn-success w-75'>CHECKOUT</button>
            </div>
          </div>
        </div>
        
        </>
        :
        <div className='my-5 pt-5 fw-bold fs-3 text-center text-danger'>Your cart is Empty </div>
        }
      </div>
      
</>
  )
}

export default Cart
