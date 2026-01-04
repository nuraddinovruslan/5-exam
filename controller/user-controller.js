const AuthorSchema = require("../schema/user.schema")

const getAllElements = async (req, res, next) => {
    try {
        const authors = await AuthorSchema.find().populate("author_id", "-_id")

        res.status(200).json(authors)
    } catch (error) {
        next(error)
    }
}

const search = async (req, res, next) => {
    try {
        const { name } = req.query
        const searchingResult = await AuthorSchema.find({
            user_name: { $regex: name, $options: "i" }
        })

        res.status(200).json(searchingResult)
    } catch (error) {
        next(error)
    }
}

const getOneElement = async (req, res, next) => {
    try {
        const { id } = req.params
        const author = await AuthorSchema.findById(id)

        if (!author) {
            throw customErrorHandler.NotFound("Element not found")
        }

        const foundedUser = await BookSchema.find({ author_id: id })

        res.status(200).json({ author, foundedUser })
    } catch (error) {
        next(error)
    }
}

const addElement = async (req, res, next) => {
    try {
        const { user_name, } = req.body
        await AuthorSchema.create({ user_name, })
        res.status(201).json({
            message: "Added Element"
        })
    } catch (error) {
        next(error)
    }
}

const updateElement = async (req, res, next) => {
    try {
        const { id } = req.params
        const author = await AuthorSchema.findById(id)
        const { user_name, } = req.body
        if (!author) {
            throw customErrorHandler.NotFound("Element not found")
        }

        await AuthorSchema.findByIdAndUpdate(id,
            { user_name, })

        res.status(200).json({
            message: "Element Updated"
        })
    } catch (error) {
        next(error)
    }
}

const deleteElement = async (req, res, next) => {
    try {
        const { id } = req.params
        const author = await AuthorSchema.findById(id)
        if (!author) {
            throw customErrorHandler.NotFound("Element not found")
        }

        await AuthorSchema.findByIdAndDelete(id)

        res.status(200).json({
            message: "Element deleted"
        })
    } catch (error) {
        next(error)
    }
}

module.exports = {
    getAllElements,
    addElement,
    getOneElement,
    updateElement,
    deleteElement,
    search
}
 