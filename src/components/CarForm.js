import React, { useEffect, useRef } from "react";

export default function CarForm({ addCar, updateCar, selectedCar }) {
  const modelRef = useRef();
  const vendorRef = useRef();
  const priceRef = useRef();
  const imgRef = useRef();

  useEffect(() => {
    if (selectedCar) {
      modelRef.current.value = selectedCar.model;
      vendorRef.current.value = selectedCar.vendor;
      priceRef.current.value = selectedCar.price;
      imgRef.current.value = selectedCar.imgUrl;
    }
  }, [selectedCar]);

  const clearInputs = () => {
    modelRef.current.value = "";
    vendorRef.current.value = "";
    priceRef.current.value = "";
    imgRef.current.value = "";
  };

  const handleAdd = () => {
    const model = modelRef.current.value.trim();
    const vendor = vendorRef.current.value.trim();
    const price = priceRef.current.value.trim();
    const imgUrl = imgRef.current.value.trim();

    if (!model || !vendor || !price || !imgUrl) {
      alert("Please fill in all fields!");
      return;
    }

    addCar({
      model,
      vendor,
      price: Number(price),
      imgUrl,
    });

    clearInputs();
  };

  const handleUpdate = () => {
    if (!selectedCar) {
      alert("Please select a vehicle first!");
      return;
    }

    const model = modelRef.current.value.trim();
    const vendor = vendorRef.current.value.trim();
    const price = priceRef.current.value.trim();
    const imgUrl = imgRef.current.value.trim();

    if (!model || !vendor || !price || !imgUrl) {
      alert("Please fill in all fields!");
      return;
    }

    updateCar({
      id: selectedCar.id,
      model,
      vendor,
      price: Number(price),
      imgUrl,
    });

    clearInputs();
  };

  return (
    <div className="form-container">
      <h2>Car Form</h2>

      <input ref={modelRef} type="text" placeholder="Model" />

      <input ref={vendorRef} type="text" placeholder="Vendor" />

      <input ref={priceRef} type="number" placeholder="Price" />

      <input ref={imgRef} type="text" placeholder="Image Url" />

      <div className="form-buttons">
        <button className="add-btn" onClick={handleAdd}>
          Add Car
        </button>

        <button className="update-btn" onClick={handleUpdate}>
          Update Car
        </button>
      </div>
    </div>
  );
}
