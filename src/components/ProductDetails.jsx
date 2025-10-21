import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');

  const fetchProduct = async () => {
    try {
      const res = await axios.get(`https://blackterry-back-end.onrender.com/api/products/${id}`);
      setProduct(res.data);
      if (res.data.colors.length > 0) setSelectedColor(res.data.colors[0].color);
    } catch (err) {
      console.error('Failed to fetch product', err);
    }
  };

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const newItem = {
      id: product._id,
      title: product.title,
      price: product.offerPrice,
      image: product.images[0],
      color: selectedColor,
      size: selectedSize,
    };
    cart.push(newItem);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Product added to Cart');
    navigate('/cart');
  };

  const handleAddToWishlist = () => {
    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const newItem = {
      id: product._id,
      title: product.title,
      price: product.offerPrice,
      image: product.images[0],
      color: selectedColor,
      size: selectedSize,
    };
    wishlist.push(newItem);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    alert('Product added to Wishlist');
    navigate('/wishlist');
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (!product) return <div className="container mt-4">Loading product...</div>;

  return (
    <div className="container mt-4">
      <div className="card mb-4 shadow-lg">
        <div className="row g-0">
          <div className="col-md-5">
            <img
              src={product.images[0]}
              className="img-fluid rounded-start"
              alt={product.title}
              style={{ height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div className="col-md-7">
            <div className="card-body">
              <h3 className="card-title">{product.title}</h3>
              <p className="card-text">{product.description}</p>
              <p className="card-text">
                <del className="text-muted">₹{product.actualPrice}</del>{' '}
                <strong>₹{product.offerPrice}</strong>
              </p>

              {product.freeDelivery && <span className="badge bg-success mb-2">Free Delivery</span>}

              <h5>Features:</h5>
              <ul>
                {Object.entries(product.features).map(([key, value]) => (
                  <li key={key}>
                    <strong>{key}:</strong> {value}
                  </li>
                ))}
              </ul>

              {product.colors.length > 0 && (
                <div className="mb-3">
                  <label className="form-label">Color:</label>
                  <select
                    className="form-select"
                    value={selectedColor}
                    onChange={(e) => setSelectedColor(e.target.value)}
                  >
                    {product.colors.map((colorObj) => (
                      <option key={colorObj._id} value={colorObj.color}>
                        {colorObj.color}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {selectedColor && (
                <div className="mb-3">
                  <label className="form-label">Size:</label>
                  <select
                    className="form-select"
                    value={selectedSize}
                    onChange={(e) => setSelectedSize(e.target.value)}
                  >
                    {product.colors
                      .find((c) => c.color === selectedColor)
                      ?.sizes.map((sizeObj) => (
                        <option key={sizeObj._id} value={sizeObj.size}>
                          {sizeObj.size} ({sizeObj.stock} in stock)
                        </option>
                      ))}
                  </select>
                </div>
              )}

              <button className="btn btn-primary me-2" onClick={handleAddToCart}>
                Add to Cart
              </button>
              <button className="btn btn-warning" onClick={handleAddToWishlist}>
                Add to Wishlist
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
