import sql from "../config/db.js";

const SAMPLE_PRODUCTS = [
  {
    name: "",
    price: 0.00,
    image: ""
  },
]

async function seedDatabase() {
  try {
    // Clear existing test data
    await sql`
      TRUNCATE TABLE products RESTART INDENTITY;
    `

    for ( const product of SAMPLE_PRODUCTS ) {
      await sql`
        INSERT INTO products ( name, price, image )
        VALUES ( ${product.name}, ${product.price}, ${product.image} );
      `
    }

    console.log('Database seeded successfully!')
    process.exit(0);
  }
  catch (e) {
    console.error(`Error seeding database: ${e.message}`)
    process.exit(1);
  }
}


seedDatabase();