
import React, { useState, useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import "./AddOnsSelection.css";

import speakerImg from "../image/speaker.jpg";
import microphoneImg from "../image/microphone.jpg";
import whiteboardImg from "../image/whiteboard.png";
import projectorImg from "../image/projector.webp";
import signageImg from "../image/signage.jpg";


import { SelectionContext } from "./SelectionContext";
import ShowDetailsModal from "./ShowDetailsModal";

function AddOnsSelection() {
  const addOns = [
    { name: "Projectors", price: 200, image: projectorImg },
    { name: "Speakers", price: 35, image: speakerImg },
    { name: "Microphones", price: 45, image: microphoneImg },
    { name: "Whiteboards", price: 80, image: whiteboardImg },
    { name: "Signage", price: 80, image: signageImg },
  ];

  const [quantities, setQuantities] = useState(Array(addOns.length).fill(0));
  const [showModal, setShowModal] = useState(false);

  const {
    addonSelections,
    setAddonSelections,
    productSelections,
    mealSelections,
    totalCost,
  } = useContext(SelectionContext);

  
  useEffect(() => {
    const updatedSelections = addOns
      .map((item, index) => ({
        name: item.name,
        unitCost: item.price,
        quantity: quantities[index],
        subtotal: quantities[index] * item.price,
      }))
      .filter((item) => item.quantity > 0);

    setAddonSelections(updatedSelections);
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
    (sum, qty, index) => sum + qty * addOns[index].price,
    0
  );

  
  const allSelections = [
    ...productSelections,
    ...addonSelections,
    ...mealSelections,
  ];

  return (
    <div className="addons-page">
      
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

      
      <h2 className="section-title">Add-ons Selection</h2>
      <div className="addons-container">
        {addOns.map((item, index) => (
          <div key={index} className="addon-card">
            <img src={item.image} alt={item.name} className="addon-image" />
            <h3>{item.name}</h3>
            <p>${item.price}</p>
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

      
      <ShowDetailsModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        selections={allSelections}
        totalCost={totalCost}
      />
    </div>
  );
}

export default AddOnsSelection;
