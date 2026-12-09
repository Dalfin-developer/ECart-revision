import React, { useEffect, useState } from 'react'
import Card from 'react-bootstrap/Card';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { getAllProducts } from '../Redux/slices/produceSlice';
import Header from '../Components/Header';
import { FaBackward, FaForward } from 'react-icons/fa';

function Products() {
    const { loading, allProducts, error } = useSelector(state => state.productReducer)
    console.log(allProducts);
    const dispatch = useDispatch()

    // pagination simple logic 
    const [currentPage,setCurrentPage]= useState(1)
    const totalProductsPerPage = 8
    const totalPages = Math.ceil(allProducts.length/totalProductsPerPage)
    const currentPageLastIndex = currentPage*totalProductsPerPage
    const currentPagFirstIndex = currentPageLastIndex-totalProductsPerPage
    const visibeleProductsArray = allProducts?.slice(currentPagFirstIndex,currentPageLastIndex)

    const navigateToNextPage = ()=>{
        currentPage!=totalPages && setCurrentPage(currentPage+1)
    }
    const navigateToPrevPage = ()=>{
        currentPage!=1 && setCurrentPage(currentPage-1)
    }


    useEffect(() => {
        dispatch(getAllProducts())
    }, [])
    return (
        <>
            <Header insideProduct />

            <div className='m-5 '>
                {
                    loading ?
                        <div className='fs-3 text-danger fw-bold text-center pt-5'>Loadiing.....</div>
                        :
                        <div className="row pt-5">
                            {/* Duplicating ACCORDING TO PRODUUCTS */}
                            {
                                allProducts.length > 0 ?
                                    visibeleProductsArray.map(product => (
                                        <div className="col-3 mb-2">
                                            {/* cards */}
                                            <Card className='shadow p-3'>
                                                <Card.Img style={{ height: '250px' }} variant="top" src={product.thumbnail} />
                                                <Card.Body className='text-center'>
                                                    <Card.Title className='fw-bold fs-5'>{product.title}</Card.Title>
                                                    <Link to={`/view/${product.id}`} className='btn btn-primary' variant="primary">View More</Link>
                                                </Card.Body>
                                            </Card>
                                        </div>
                                    ))
                                    :
                                    <div className='text-center text-danger fw-bold'>No Products Found</div>
                            }
                            <div className=' my-5 text-center text-primary fw-bold fs-4'>
                                <button onClick={navigateToPrevPage} className='btn btn-primary'><FaBackward/></button>
                               { ` ${currentPage} 0f ${totalPages} `}
                                <button onClick={navigateToNextPage} className='btn btn-primary'><FaForward/></button>
                            </div>
                        </div>
                }
            </div>

        </>
    )
}

export default Products
