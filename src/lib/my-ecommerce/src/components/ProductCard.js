// This file defines the ProductCard component for displaying individual products. 
import React from 'react';

const ProductCard = ({ product }) => {
    return (
        <div className="card">
            <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded-lg" />
            <h2 className="text-lg font-semibold mt-2">{product.name}</h2>
            <p className="text-gray-700 mt-1">${product.price}</p>
            <button className="btn-primary mt-4">Add to Cart</button>
        </div>
    );
};

export default ProductCard;