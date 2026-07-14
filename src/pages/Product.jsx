import React from 'react'
import Products from '../components/Products'

function Product(){
    return (
        <div>
            <h1 style={{textAlign: 'center', padding: '20px', fontSize: '2.5rem', color: '#1E293B'}}>Our Toys</h1>
            <Products />
        </div>
    )
}

export default Product