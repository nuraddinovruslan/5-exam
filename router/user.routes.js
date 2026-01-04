const {Router} = require("express")
const { getAllAuthors, addAuthor, getOneAuthor, updateAuthor, deleteAuthor, search, getAllElements, addElement, getOneElement, updateElement, deleteElement } = require("../controller/user-controller")
const userRoutes = Router()


userRoutes.get("/get_all_authors", getAllElements)
userRoutes.post("/add_author", addElement)
userRoutes.get("/get_one_author/:id", getOneElement)
userRoutes.put("/update_author/:id", updateElement)
userRoutes.delete("/delete_author/:id", deleteElement)
userRoutes.get("/search", search)

module.exports = userRoutes