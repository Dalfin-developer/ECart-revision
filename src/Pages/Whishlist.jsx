import { faCartPlus, faHeartCirclePlus, faHeartCircleXmark } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react'
import Card from 'react-bootstrap/Card';  
import Header from '../Components/Header';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromWhishlist } from '../Redux/slices/whishlistSlice';
import Swal from 'sweetalert2';
import { addToCart } from '../Redux/slices/cartSlice';

function Whishlist() {
  const userwhishlist = useSelector(state=>state.whishlistReducer)
  const dispatch  = useDispatch()

  const userCart = useSelector(state=>state.cartReducer)

  const handleRemoveWhishlist = (pId)=>{
   if(confirm("Are you sure do you want to remove from whishlist")){
    dispatch(removeFromWhishlist(pId))
   }
  }
  
   const handleCart = (product)=>{
        //check product already exist in the cart         
        const existingProduct = userCart?.find(item=>item?.id==product?.id)
        dispatch(addToCart(product)) 
        dispatch(removeFromWhishlist(product.id))
        Swal.fire({
          Title:"Successfull",
          text:existingProduct?`${product.title} Price and quantity is incremented`:`${product.title} is added to the cart`,
          icon:"success",
          confirmButtonText:"OK"
        })     
  }
      
  return (
<>
      <Header/>
      <div className='container m-5'>
         <h1 className=' pt-5 text-primary fw-bolder'>Users Whishlist </h1>
        {
          (userwhishlist?.length>0)?
          <>
            
           
          <div className="row mt-4">
                    {/* Duplicating ACCORDING TO PRODUUCTS */}
                    
                        {
                          userwhishlist.map(pro=>(
                            <div className='col-lg-3'>
                              {/* Cards */}
                            <Card key={pro.id} className='shadow p-3'>
                            <Card.Img style={{height:'250px'}} variant="top" src={pro?.thumbnail} />
                            <Card.Body className='text-center'>
                                <Card.Title className='fw-bold fs-6'>{pro?.title}</Card.Title>
                                <div className='d-flex justify-content-evenly mt-2'>
                                  <button onClick={()=>handleRemoveWhishlist(pro.id)} className='btn fs-4'><FontAwesomeIcon className='text-danger' icon={faHeartCircleXmark} /></button>
                                  <button onClick={()=>{handleCart(pro)}} className='btn fs-4'><FontAwesomeIcon className='text-success' icon={faCartPlus} /></button>
                                </div>
                            </Card.Body>
                        </Card>
                        </div>
                          ))
                        }
                    
            </div>
  
          </>
          :
          <div className='my-5 pt-5 fw-bold fs-3 text-center text-danger'>Empty WhishList</div>
        }
      </div>
      
</>
  )
}

export default Whishlist
