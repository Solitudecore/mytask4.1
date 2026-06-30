import React from "react";

export default function CarCard({ car, selectCar }) {
  return (
    <div className="car-card" onClick={() => selectCar(car)}>
      <img src={car.imgUrl} alt={car.model} width="120" />

      <div>
        <h3>{car.model}</h3>
        <p>{car.vendor}</p>
        <p>{car.price} ₼</p>
      </div>
    </div>
  );
}
