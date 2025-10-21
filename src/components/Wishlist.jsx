import React, { useEffect, useState } from 'react';

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const storedWishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    setWishlist(storedWishlist);
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">My Wishlist</h2>
      <div className="row">
        {wishlist.length === 0 ? (
          <p>No items in your wishlist.</p>
        ) : (
          wishlist.map((item, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div className="card h-100 shadow">
                <img
                  src={item.image}
                  className="card-img-top"
                  alt={item.title}
                  style={{ height: '250px', objectFit: 'cover' }}
                />
                <div className="card-body">
                  <h5 className="card-title">{item.title}</h5>
                  <p className="card-text">₹{item.price}</p>
                  {item.color && <p>Color: {item.color}</p>}
                  {item.size && <p>Size: {item.size}</p>}
                  <button
                    className="btn btn-danger mt-2"
                    onClick={() => {
                      const updatedList = wishlist.filter((_, i) => i !== index);
                      setWishlist(updatedList);
                      localStorage.setItem('wishlist', JSON.stringify(updatedList));
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Wishlist;
