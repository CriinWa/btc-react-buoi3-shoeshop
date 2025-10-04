import React from 'react';

const ShoeModal = ({ shoe, onClose, onAddToCart }) => {
    if (!shoe) return null;

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} onClick={handleBackdropClick}>
            <div className="modal-dialog modal-lg modal-dialog-centered">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">
                            <i className="bi bi-info-circle me-2"></i>
                            Chi tiết sản phẩm
                        </h5>
                    </div>
                    <div className="modal-body">
                        <div className="row">
                            <div className="col-md-6">
                                <img 
                                    src={shoe.image} 
                                    alt={shoe.name}
                                    className="img-fluid rounded shadow"
                                />
                            </div>
                            <div className="col-md-6">
                                <h3 className="mb-3">{shoe.name}</h3>
                                
                                <div className="mb-3">
                                    <span className="badge bg-primary me-2">ID: {shoe.id}</span>
                                    <span className="badge bg-secondary">Alias: {shoe.alias}</span>
                                </div>

                                <div className="mb-3">
                                    <h4 className="text-success">${shoe.price}</h4>
                                </div>

                                <div className="mb-3">
                                    <h6>Mô tả ngắn:</h6>
                                    <p className="text-muted">{shoe.shortDescription}</p>
                                </div>

                                <div className="mb-3">
                                    <h6>Mô tả chi tiết:</h6>
                                    <p className="small">{shoe.description}</p>
                                </div>

                                <div className="mb-3">
                                    <span className="fw-bold">Số lượng còn lại: </span>
                                    <span className={`badge ${shoe.quantity > 50 ? 'bg-success' : shoe.quantity > 10 ? 'bg-warning' : 'bg-danger'}`}>
                                        {shoe.quantity}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button 
                            type="button" 
                            className="btn btn-primary w-100"
                            onClick={() => {
                                onAddToCart(shoe);
                                onClose();
                            }}
                        >
                            <i className="bi bi-cart-plus me-2"></i>
                            Thêm vào giỏ hàng
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShoeModal;