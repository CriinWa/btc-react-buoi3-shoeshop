import React from 'react';

const ShoeCard = ({ shoe, onViewDetail, onAddToCart }) => {
    return (
        <div className="card h-100 shadow-sm" style={{ cursor: 'pointer' }} onClick={() => onViewDetail(shoe)}>
            <img 
                src={shoe.image} 
                className="card-img-top" 
                alt={shoe.name}
                style={{ height: '250px', objectFit: 'cover' }}
            />
            <div className="card-body d-flex flex-column">
                <h5 className="card-title">{shoe.name}</h5>
                <p className="card-text text-muted small flex-grow-1">
                    {shoe.shortDescription}
                </p>
                <div className="mt-auto">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <span className="h5 text-success mb-0">${shoe.price}</span>
                        <small className="text-muted">Còn: {shoe.quantity}</small>
                    </div>
                    <div className="d-grid">
                        <button 
                            className="btn btn-primary"
                            onClick={(e) => {
                                e.stopPropagation();
                                onAddToCart(shoe);
                            }}
                        >
                            <i className="bi bi-cart-plus me-2"></i>
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShoeCard;