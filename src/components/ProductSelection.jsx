
import React, { useState, useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import "./ProductSelection.css";

import conferenceImg from "../image/conference.webp";
import auditoriumImg from "../image/auditorium.jpg";
import presentationImg from "../image/presentation.jpg";
import largeMeetingImg from "../image/largeMeeting.jpg";
import smallMeetingImg from "../image/smallMeeting.jpeg";


import { SelectionContext } from "./SelectionContext";
import ShowDetailsModal from "./ShowDetailsModal";

function ProductSelection() {
  const rooms = [
    { name: "Conference Room (Capacity:15)", price: 1500, image: conferenceImg },
    { name: "Auditorium Hall (Capacity:200)", price: 5500, image: auditoriumImg },
    { name: "Presentation Room (Capacity:50)", price: 3500, image: presentationImg },
    { name: "Large Meeting Room (Capacity:10)", price: 1000, image: largeMeetingImg },
    { name: "Small Meeting Room (Capacity:5)", price: 800, image: smallMeetingImg },
  ];

  const [quantities, setQuantities] = useState(Array(rooms.length).fill(0));
  const [showModal, setShowModal] = useState(false);

  const {
    productSelections,
    setProductSelections,
    addonSelections,
    mealSelections,
    totalCost,
  } = useContext(SelectionContext);

  
  useEffect(() => {
    const updatedSelections = rooms
      .map((room, index) => ({
        name: room.name,
        unitCost: room.price,
        quantity: quantities[index],
        subtotal: quantities[index] * room.price,
      }))
      .filter((item) => item.quantity > 0);

    setProductSelections(updatedSelections);
  }, [quantities]);

  const increment = (index) => {
    const updated = [...quantities];
    updated[index]++;
    setQuantities(updated);
  };

  const decrement = (index) => {
    const updated = [...quantities];
    if (updated[index] > 0) updated[index]--;
    setQuantities(updated);
  };

  const pageTotal = quantities.reduce(
    (sum, qty, index) => sum + qty * rooms[index].price,
    0
  );

  
  const allSelections = [
    ...productSelections,
    ...addonSelections,
    ...mealSelections,
  ];

  return (
    <div className="product-page">
      
      <nav className="navbar">
        <h2 className="logo">Conference Expense Planner</h2>
        <div className="nav-links">
          <Link to="/product-selection">Venue</Link>
          <Link to="/addons">Add-ons</Link>
          <Link to="/meals">Meals</Link>
        </div>
        <button className="details-btn" onClick={() => setShowModal(true)}>
          Show Details
        </button>
      </nav>

      
      <section id="venue" className="section">
        <h2 className="section-title">Venue Room Selection</h2>
        <div className="room-container">
          {rooms.map((room, index) => (
            <div key={index} className="room-card">
              <img src={room.image} alt={room.name} className="room-image" />
              <h3>{room.name}</h3>
              <p>${room.price}</p>
              <div className="counter">
                <button onClick={() => decrement(index)}>-</button>
                <span>{quantities[index]}</span>
                <button onClick={() => increment(index)}>+</button>
              </div>
            </div>
          ))}
        </div>

        <div className="total">
          <h3>Total Cost: ${pageTotal}</h3>
        </div>
      </section>

      
      <ShowDetailsModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        selections={allSelections}
        totalCost={totalCost}
      />
    </div>
  );
}

export default ProductSelection;
