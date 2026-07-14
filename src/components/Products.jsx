import React from 'react'
import { useState, useEffect } from 'react';

function Products()  {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:8000/api/products/')
            .then((res) => res.json())
            .then((data) => {
                setProducts(data);
                setLoading(false);
            })

        
        .catch((err) =>  console.error( err));
            
        }, []);
        if (loading) return <p style={{ textAlign: 'center' }}>Loading...</p>;
        return (
            <div style={styles.grid} >
                {products.map((product) => (
                    <div key={product.id} style={ styles.card }>
                        <img src={product.image} alt={product.title} style={{ width: '50%', height: '150px', objectFit: 'contain', borderRadius: '5px' }} />
                        <h3>{product.title.slice(0,40)}</h3>
                        {product.category && <p style={{fontSize: '0.9rem', color: '#666'}}>{product.category}</p>}
                        {product.age_group && <p style={{fontSize: '0.8rem', color: '#999'}}>Ages: {product.age_group}</p>}
                        <p style={{fontSize: '1.2rem', fontWeight: 'bold', color: '#10B981'}}>${product.price}</p>
                        <button style={styles.button}>{product.in_stock ? 'Add to Cart' : 'Out of Stock'}</button>
                    </div>
                ))}
            </div>
        )
    }
    const styles={
        grid:{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px',
            padding: '40px',
        },
        card: {
            border: '1px solid #e0e0e0',
            borderRadius: '8px',
            padding: '15px',
            textAlign: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            transition: 'transform 0.3s ease, boxShadow 0.3s ease',
            cursor: 'pointer',
            ':hover': {
                transform: 'translateY(-5px)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
            }
        },
        button: {
            background: '#10B981',
            color: 'white',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '0.9rem',
            fontWeight: 'bold',
            marginTop: '10px',
            width: '100%',
            transition: 'background 0.3s ease'
        }
    }
    

export default Products