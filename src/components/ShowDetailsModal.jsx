import React from "react";
import "./ShowDetailsModal.css";

const ShowDetailsModal = ({ isOpen, onClose, selections, totalCost }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <h2 className="modal-title">Total Cost for the Event</h2>
        <h1 className="modal-total">${totalCost.toLocaleString()}</h1>

        <table className="details-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Unit Cost</th>
              <th>Quantity</th>
              <th>Total Cost</th>
            </tr>
          </thead>
          <tbody>
            {selections.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>${item.unitCost}</td>
                <td>{item.quantity}</td>
                <td>${item.subtotal}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <button className="close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default ShowDetailsModal;
