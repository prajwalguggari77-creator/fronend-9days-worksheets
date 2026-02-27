import React from 'react'
function Menu() {
  const coffeeItems = [
    { name: "Espresso", price: 120 },
    { name: "Cappuccino", price: 180 },
    { name: "Latte", price: 200 },
    { name: "Mocha", price: 220 },
  ];

  const teaItems = [
    { name: "Green Tea", price: 100 },
    { name: "Masala Chai", price: 120 },
    { name: "Lemon Ginger Tea", price: 140 },
  ];

  return (
    <section className="menu-section">
      <h2>Our Delicious Menu</h2>

      <h3>Coffee</h3>
      {coffeeItems.map((item, index) => (
        <div className="menu-row" key={index}>
          <div className="menu-left">
            <img
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93"
              alt="coffee"
            />
            <div>
              <h4>{item.name}</h4>
              <p>Freshly brewed premium coffee.</p>
            </div>
          </div>

          <div className="menu-right">
            <span>₹{item.price}</span>
            <button>Add to Cart</button>
          </div>
        </div>
      ))}

      <h3>Tea</h3>
      {teaItems.map((item, index) => (
        <div className="menu-row" key={index}>
          <div className="menu-left">
            <img
              src="https://images.unsplash.com/photo-1511920170033-f8396924c348"
              alt="tea"
            />
            <div>
              <h4>{item.name}</h4>
              <p>Refreshing and aromatic tea blend.</p>
            </div>
          </div>

          <div className="menu-right">
            <span>₹{item.price}</span>
            <button>Add to Cart</button>
          </div>
        </div>
      ))}
    </section>
  );
}

export default Menu;

