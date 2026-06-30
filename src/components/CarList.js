import React from "react";
import CarCard from "./CarCard";

export default function CarList({ cars, selectCar }) {
  return (
    <div className="car-list">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} selectCar={selectCar} />
      ))}
    </div>
  );
}
