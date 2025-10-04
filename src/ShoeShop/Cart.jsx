import React from 'react';

const Cart = ({ cartItems, onUpdateQuantity, onRemoveItem, isVisible, onClose }) => {
    if (!isVisible) return null;

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    const getTotalPrice = () => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    const getTotalItems = () => {
        return cartItems.reduce((total, item) => total + item.quantity, 0);
    };

    return (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} onClick={handleBackdropClick}>
            <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
                <div className="modal-content">
                    <div className="modal-header bg-dark text-white">
                        <h5 className="modal-title">
                            <i className="bi bi-cart3 me-2"></i>
                            Giỏ hàng của bạn ({getTotalItems()} sản phẩm)
                        </h5>
                    </div>
                    <div className="modal-body p-0">
                        {cartItems.length === 0 ? (
                            <div className="text-center py-5">
                                <i className="bi bi-cart-x display-1 text-muted"></i>
                                <h4 className="mt-3 text-muted">Giỏ hàng trống</h4>
                                <p className="text-muted">Hãy thêm sản phẩm vào giỏ hàng để mua sắm!</p>
                            </div>
                        ) : (
                            <div className="table-responsive">
                                <table className="table table-hover mb-0">
                                    <thead className="table-light">
                                        <tr>
                                            <th>Sản phẩm</th>
                                            <th width="120">Đơn giá</th>
                                            <th width="150">Số lượng</th>
                                            <th width="120">Thành tiền</th>
                                            <th width="80">Thao tác</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {cartItems.map(item => (
                                            <tr key={item.id}>
                                                <td>
                                                    <div className="d-flex align-items-center">
                                                        <img 
                                                            src={item.image} 
                                                            alt={item.name}
                                                            className="rounded me-3"
                                                            style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                                                        />
                                                        <div>
                                                            <h6 className="mb-1">{item.name}</h6>
                                                            <small className="text-muted">{item.alias}</small>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="align-middle">
                                                    <span className="fw-bold text-success">${item.price}</span>
                                                </td>
                                                <td className="align-middle">
                                                    <div className="input-group input-group-sm" style={{ width: '120px' }}>
                                                        <button 
                                                            className="btn btn-outline-secondary"
                                                            type="button"
                                                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                                            disabled={item.quantity <= 1}
                                                        >
                                                            <i className="bi bi-dash"></i>
                                                        </button>
                                                        <input 
                                                            type="text" 
                                                            className="form-control text-center" 
                                                            value={item.quantity}
                                                            readOnly
                                                        />
                                                        <button 
                                                            className="btn btn-outline-secondary"
                                                            type="button"
                                                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                                        >
                                                            <i className="bi bi-plus"></i>
                                                        </button>
                                                    </div>
                                                </td>
                                                <td className="align-middle">
                                                    <span className="fw-bold text-primary">${(item.price * item.quantity).toFixed(2)}</span>
                                                </td>
                                                <td className="align-middle">
                                                    <button 
                                                        className="btn btn-outline-danger btn-sm"
                                                        onClick={() => onRemoveItem(item.id)}
                                                        title="Xóa sản phẩm"
                                                    >
                                                        <i className="bi bi-trash"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                    {cartItems.length > 0 && (
                        <div className="modal-footer bg-light">
                            <div className="w-100 d-flex justify-content-between align-items-center">
                                <div>
                                    <h5 className="mb-0">
                                        Tổng cộng: <span className="text-danger fw-bold">${getTotalPrice().toFixed(2)}</span>
                                    </h5>
                                    <small className="text-muted">{getTotalItems()} sản phẩm trong giỏ hàng</small>
                                </div>
                                <div>
                                    <button 
                                        type="button" 
                                        className="btn btn-outline-secondary me-2"
                                        onClick={onClose}
                                    >
                                        <i className="bi bi-arrow-left me-2"></i>
                                        Tiếp tục mua sắm
                                    </button>
                                    <button 
                                        type="button" 
                                        className="btn btn-success"
                                        onClick={() => {
                                            alert(`Đặt hàng thành công!\nTổng tiền: $${getTotalPrice().toFixed(2)}`);
                                            onClose();
                                        }}
                                    >
                                        <i className="bi bi-credit-card me-2"></i>
                                        Thanh toán
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Cart;