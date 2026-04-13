import sql from "../config/db.js";


export const createProduct = async (req, res) => {
  const { name, price, image } = req.body;

  try {
    if (!name || !price || !image) {
      return res.status(400).json({ message: "All fields are required!" })
    }

    const product = await sql`
      INSERT INTO products (name, price, image)
      VALUES (${name}, ${price}, ${image})
      RETURNING *;
    `

    res.status(201).json(product[0])
  }
  catch (e) {
    console.error(`Error creating product: ${e.message}`);
    res.status(500).json({ message: "Internal server Error!" })
  }
}


export const getProducts = async (req, res) => {
  try {
    const products = await sql`
      SELECT * 
      FROM products
      ORDER BY created_at DESC;
    `

    res.status(200).json(products) 
  }
  catch (e) {
    console.error(`Error getting products: ${e.message}`);
    res.status(500).json({ message: "Internal server Error!" })
  }
}


export const getProduct = async (req, res) => {
  const { id } = req.params;
  try {
    const product = await sql`
      SELECT *
      FROM products
      WHERE id=${id};
    `

    res.status(200).json(product[0])
  }
  catch (e) {
    console.error(`Error getting Product: ${e.message}`);
    res.status(500).json({ message: "Internal server Error!" })
  }
}


export const updateProduct = async (req, res) => {
  const { id } = req.params;
  const { name, price, image } = req.body;

  if (!name && !price && !image) {
    return res.status(400).json({ message: "At least one field to be updated must be provided!" })
  }

  try {
    const updatedProduct = await sql`
      UPDATE products
      SET name=${name}, price=${price}, image=${image}
      WHERE id=${id}
      RETURNING *;
    `
    
    if (updatedProduct.length === 0) {
      return res.status(404).json({ message: "Product not found!" })
    }

    res.status(200).json(updatedProduct[0])
  }
  catch (e) {
    console.error(`Error updating product: ${e.message}`);
    res.status(500).json({ message: "Internal server Error!" })
  }
}


export const deleteProduct = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedProduct = await sql`
      DELETE FROM products WHERE id=${id} RETURNING *;
    `
    
    if (deletedProduct.length === 0) {
      return res.status(404).json({ message: "Product not found!" })
    }

    res.status(200).json(deletedProduct[0])
  }
  catch (e) {
    console.error(`Error deleting: ${e.message}`);
    res.status(500).json({ message: "Internal server Error!" })
  }
}