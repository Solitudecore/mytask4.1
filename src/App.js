import React, { useState } from "react";
import { useImmer } from "use-immer";
import carsData from "./components/car";
import CarList from "./components/CarList";
import CarForm from "./components/CarForm";
import "./components/style.css";

export default function App() {
  const [cars, updateCars] = useImmer(carsData);
  const [selectedCar, setSelectedCar] = useState(null);

  const addCar = (newCar) => {
    updateCars((draft) => {
      draft.push({
        id: Date.now(),
        ...newCar,
      });
    });
  };

  const selectCar = (car) => {
    setSelectedCar(car);
  };

  const updateCar = (updatedCar) => {
    updateCars((draft) => {
      const index = draft.findIndex((car) => car.id === updatedCar.id);

      if (index !== -1) {
        draft[index] = updatedCar;
      }
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Car Management</h1>

      <div className="app-container">
        <CarList cars={cars} selectCar={selectCar} />

        <div className="form-wrapper">
          <CarForm
            addCar={addCar}
            updateCar={updateCar}
            selectedCar={selectedCar}
          />
        </div>
      </div>
    </div>
  );
}