const { Router } = require("express")

const { getCategories, addCategory, getCategory, updateCategory, deleteCategory, } = require("../controller/category.controller");
const authMiddleware = require("../middleware/auth.middleware");
const adminMiddleware = require("../middleware/admin.middleware");

const categoryRouter = Router()

categoryRouter.get("/get_categories", getCategories);

categoryRouter.post("/add_category", addCategory, authMiddleware, adminMiddleware, addCategory);

categoryRouter.get("/get_category/:id", getCategory);

categoryRouter.put("/update_category/:id", updateCategory, authMiddleware, adminMiddleware, updateCategory);

categoryRouter.delete("/delete_category/:id", deleteCategory, authMiddleware, adminMiddleware, deleteCategory);

module.exports = categoryRouter;