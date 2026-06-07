const prisma = require('../db');

const getProducts = async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      include: { category: true },
      orderBy: { createdAt: 'desc' }
    });
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch products.' });
  }
};

const createProduct = async (req, res) => {
  const { name, barcode, buying_price, selling_price, quantity, categoryId } = req.body;

  try {
    const existingProduct = await prisma.product.findUnique({ where: { barcode } });
    if (existingProduct) {
      return res.status(400).json({ error: 'A product with this barcode already exists.' });
    }

    const newProduct = await prisma.product.create({
      data: {
        name,
        barcode,
        buying_price: parseFloat(buying_price),
        selling_price: parseFloat(selling_price),
        quantity: parseInt(quantity),
        categoryId: categoryId ? parseInt(categoryId) : null,
      },
      include: { category: true }
    });

    res.status(201).json({ message: 'Product added successfully!', product: newProduct });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to add product.' });
  }
};

module.exports = { getProducts, createProduct };