import React, { useState } from 'react';
import { dataListShoe } from './dataListShoe';
import ShoeCard from './ShoeCard';
import ShoeModal from './ShoeModal';
import Cart from './Cart';

const ShoeShop = () => {
    const [selectedShoe, setSelectedShoe] = useState(null);
    const [cartItems, setCartItems] = useState([]);
    const [isCartVisible, setIsCartVisible] = useState(false);

    const handleViewDetail = (shoe) => {
        setSelectedShoe(shoe);
    };

    const handleAddToCart = (shoe) => {
        const existingItem = cartItems.find(item => item.id === shoe.id);
        if (existingItem) {
            setCartItems(cartItems.map(item => 
                item.id === shoe.id 
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            ));
        } else {
            setCartItems([...cartItems, { ...shoe, quantity: 1 }]);
        }
        alert(`Đã thêm ${shoe.name} vào giỏ hàng!`);
    };

    const getTotalItems = () => {
        return cartItems.reduce((total, item) => total + item.quantity, 0);
    };

    const handleUpdateQuantity = (itemId, newQuantity) => {
        if (newQuantity <= 0) {
            handleRemoveItem(itemId);
            return;
        }
        setCartItems(cartItems.map(item => 
            item.id === itemId 
                ? { ...item, quantity: newQuantity }
                : item
        ));
    };

    const handleRemoveItem = (itemId) => {
        setCartItems(cartItems.filter(item => item.id !== itemId));
    };

    const handleShowCart = () => {
        setIsCartVisible(true);
    };

    const handleCloseCart = () => {
        setIsCartVisible(false);
    };

    return (
        <div className="container-fluid">
            {/* Header */}
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
                <div className="container">
                    <a className="navbar-brand fs-2 fw-bold" href="#">
                        <i className="bi bi-shop me-2"></i>
                        ShoeShop
                    </a>
                    <button 
                        className="btn btn-outline-light position-relative"
                        onClick={handleShowCart}
                    >
                        <i className="bi bi-cart3 fs-5"></i>
                        <span className="ms-2">Giỏ hàng</span>
                        {getTotalItems() > 0 && (
                            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                {getTotalItems()}
                            </span>
                        )}
                    </button>
                </div>
            </nav>

            {/* Main Content */}
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <h2 className="text-center mb-4">Danh sách sản phẩm</h2>
                        <div className="row">
                            {dataListShoe.map(shoe => (
                                <div key={shoe.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
                                    <ShoeCard 
                                        shoe={shoe}
                                        onViewDetail={handleViewDetail}
                                        onAddToCart={handleAddToCart}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal */}
            {selectedShoe && (
                <ShoeModal 
                    shoe={selectedShoe}
                    onClose={() => setSelectedShoe(null)}
                    onAddToCart={handleAddToCart}
                />
            )}

            {/* Cart */}
            <Cart 
                cartItems={cartItems}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                isVisible={isCartVisible}
                onClose={handleCloseCart}
            />
        </div>
    );
};

export default ShoeShop;