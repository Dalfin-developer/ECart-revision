import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../Components/Header'

function Pnf() {
  return (
<>
  <Header/>
      <div style={{height:'80vh'}}  className='container m-5 text-center d-flex flex-column justify-content-center'>
        <h1 className='pt-5'>Page Not Found</h1>
        <div><Link to={"/"} className='btn btn-primary mt-5'>Back to Home</Link></div>      
      </div>
      
</>
  )
}

export default Pnf
