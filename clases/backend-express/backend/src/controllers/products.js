import Product from "../models/Product.js";

const getAllProducts = async (req, res) => {
    try {
        const products = await Product.findAll();
        res.json(products)
    } catch (error) {
        res.status(500).json({ message: "Error al obtener productos" })
    }
};

const getProductById = async (req, res) => {
    const { id } = req.params;
    try {
        const product = await Product.findByPk(id)
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: "Producto no encontrado" })
        }
    } catch (error) {
        res.status(500).json({ message: "Error al buscar producto" })
    }
};

const deleteProduct = async (req, res) => {
    const { id } = req.params;
    try {
        const product = await Product.findByPk(id);
        if (product) {
            await product.destroy();
            res.status(204).send();
        } else {
            res.status(404).json({ message: "Producto no encontrado" });
        }
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar producto" })
    }
};

const createProduct = async (req, res) => {
    const { name, description, price, stock } = req.body;
    try {
        const newProduct = await Product.create({ name, description, price, stock })
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(400).json({ message: "Error al crear producto" })
    }
};

const updateProduct = async (req, res) => {
    const { id } = req.params;
    const { name, description, price, stock } = req.body;
    try {
        const product = await Product.findByPk(id);
        if (product) {
            await product.update({ name, description, price, stock });
            res.json(product);
        } else {
            res.status(404).json({ message: "Producto no encontrado" })
        }
    } catch (error) {
        res.status(400).json({ message: "Error al actualizar producto" })

    }
};

export {
  getAllProducts,
  getProductById,
  deleteProduct,
  createProduct,
  updateProduct,
};