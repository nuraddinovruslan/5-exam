const {Router} = require("express")
const { addCar, getCar, getCars, updateCar, deleteCar } = require("../controller/cars.controller")
const upload = require("../utils/multer")
const authMiddleware = require("../middleware/auth.middleware")
const adminMiddleware = require("../middleware/admin.middleware")
const carsRouter = Router()


carsRouter.get("/get_all_cars", getCars)
carsRouter.post("/add_car", addCar, authMiddleware, adminMiddleware, upload.single("file"), addCar)
carsRouter.get("/get_one_car/:id", getCar)
carsRouter.put("/update_car/:id", updateCar, authMiddleware, adminMiddleware, upload.single("file"), updateCar)
carsRouter.delete("/delete_car/:id", deleteCar, authMiddleware, adminMiddleware, deleteCar)

module.exports = carsRouter