import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await axios.get('https://blackterry-back-end.onrender.com/api/products/'); 
      setProducts(res.data);
      setFilteredProducts(res.data);
    } catch (err) {
      console.error('Failed to fetch products', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    const filtered = products.filter(product =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredProducts(filtered);
  }, [searchTerm, products]);

  if (loading) return <div className="container mt-4">Loading products...</div>;

  return (
    <div>
      <div className="container mt-4">
        <h2>Products</h2>

     
        <div className="mb-4">
          <input
            type="text"
            className="form-control"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="row">
          {filteredProducts.length === 0 ? (
            <p>No products found.</p>
          ) : (
            filteredProducts.map(product => (
              <div key={product._id} className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
                <div className="card h-100">
                  <img
                    src={product.images[0]}
                    className="card-img-top"
                    alt={product.title}
                    style={{ height: 200, objectFit: 'cover' }}
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{product.title}</h5>
                    <p className="card-text mb-1">
                      <del className="text-muted">₹{product.actualPrice}</del> {' '}
                      <strong>₹{product.offerPrice}</strong>
                    </p>
                    <Link 
                      to={`/product/${product._id}`}   
                      className="btn btn-primary mt-auto"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
