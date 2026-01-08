const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const Car = require("../schema/car.schema");
const customErrorHandler = require("../utils/custom-error-handler");

// GET ALL CARS
const getCars = async (req, res, next) => {
  try {
    const cars = await Car.find();
    res.status(200).json(cars);
  } catch (error) {
    next(error);
  }
};

// ADD CAR
const addCar = async (req, res, next) => {
  try {
    const { brand, model, year, price } = req.body || {};

    if (!brand || !model || !year || !price) {
      return next(customErrorHandler.BadRequest("All fields are required"));
    } 

    if (!req.file) {
      return next(customErrorHandler.BadRequest("Image is required"));
    }

    const image_url = `http://localhost:4001/images/${req.file.filename}`;

    const car = await Car.create({
      brand,
      model,
      year,
      price,
      image: image_url,
      createdBy: req.user ? req.user.id : new mongoose.Types.ObjectId(),
    });

    res.status(201).json({
      message: "Car added successfully",
      car,
    });
  } catch (error) {
    next(error);
  }
};

// GET SINGLE CAR
const getCar = async (req, res, next) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      return next(customErrorHandler.NotFound("Car not found"));
    }
    res.status(200).json(car);
  } catch (error) {
    next(error);
  }
};

// UPDATE CAR
const updateCar = async (req, res, next) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      return next(customErrorHandler.NotFound("Car not found"));
    }

    const { brand, model, year, price } = req.body || {};
    const updateData = {
      brand: brand || car.brand,
      model: model || car.model,
      year: year || car.year,
      price: price || car.price,
    };

    if (req.file) {
      if (car.image) {
        const oldImagePath = path.join(__dirname, "../upload/images", path.basename(car.image));
        if (fs.existsSync(oldImagePath)) fs.unlinkSync(oldImagePath);
      }
      updateData.image = `http://localhost:4001/images/${req.file.filename}`;
    }

    const updatedCar = await Car.findByIdAndUpdate(req.params.id, updateData, { new: true });

    res.status(200).json({
      message: "Car updated successfully",
      car: updatedCar,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE CAR
const deleteCar = async (req, res, next) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      return next(customErrorHandler.NotFound("Car not found"));
    }

    if (car.image) {
      const oldImagePath = path.join(__dirname, "../upload/images", path.basename(car.image));
      if (fs.existsSync(oldImagePath)) fs.unlinkSync(oldImagePath);
    }

    await Car.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: "Car deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = { getCars, addCar, getCar, updateCar, deleteCar };
