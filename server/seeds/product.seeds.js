import sql from "../config/db.js";


const SAMPLE_PRODUCTS = [
  {
    name: "Iphone 14 Pro Max",
    price: 1099.99,
    image: "https://images.unsplash.com/photo-1680687688158-e9165395ff00?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aXBob25lJTIwMTQlMjBwcm8lMjBtYXh8ZW58MHx8MHx8fDA%3D"
  },
  {
    name: "Lenovo Thinkpad",
    price: 1499.99,
    image: "https://images.unsplash.com/photo-1763162139130-240507e9fad5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bGVub3ZvJTIwdGhpbmtwYWR8ZW58MHx8MHx8fDA%3D"
  },
  {
    name: "Airpods Pro",
    price: 249.99,
    image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWlycG9kcyUyMHByb3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    name: "Nike Air Max 270",
    price: 150.00,
    image: "https://images.unsplash.com/photo-1662411198835-c5a151d2af9e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8TmlrZSUyMGFpcm1heHxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    name: "Lipstick",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1645961359170-c01fa306aa6b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZHVjdHMlMjBwaG90b2dyYXBoc3xlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    name: "Sheridan Liqueur",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1663155193682-b02908a95644?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHByb2R1Y3RzJTIwcGhvdG9ncmFwaHN8ZW58MHx8MHx8fDA%3D"
  },
  {
    name: "Wireless headphones",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1594215741864-6024bef4f3e3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHByb2R1Y3RzJTIwcGhvdG9ncmFwaHN8ZW58MHx8MHx8fDA%3D"
  },
  {
    name: "Patek Philippe Watch",
    price: 5000.00,
    image: "https://images.unsplash.com/photo-1663564307096-e635ce2addeb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cGF0ZWslMjBwaGlsaXBwZSUyMHdhdGNofGVufDB8fDB8fHww"
  },
  {
    name: "Rolex Watch",
    price: 1000.00,
    image: "https://images.unsplash.com/photo-1619976442556-210d9a914669?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cm9sZXglMjBsdXh1cnklMjB3YXRjaHxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    name: "MacBook Pro",
    price: 1999.99,
    image: "https://images.unsplash.com/photo-1569770218135-bea267ed7e84?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG1hY2Jvb2slMjBwcm98ZW58MHx8MHx8fDA%3D"
  },
  {
    name: "Home Theater System",
    price: 500.00,
    image: "https://images.unsplash.com/photo-1595432541891-a461100d3054?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGhvbWUlMjB0aGVhdGVyJTIwc3BlYWtlcnN8ZW58MHx8MHx8fDA%3D"
  },
  {
    name: "Television",
    price: 900.00,
    image: "https://images.unsplash.com/photo-1643208589884-1aa3a8a67b67?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHR2JTIwc2NyZWVufGVufDB8fDB8fHww"
  },
  {
    name: "Laptop stand",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1623251606108-512c7c4a3507?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGFwdG9wJTIwc3RhbmR8ZW58MHx8MHx8fDA%3D"
  },
  {
    name: "Bluetooth Speaker",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Ymx1ZXRvb3RoJTIwc3BlYWtlcnxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    name: "Sunglasses",
    price: 20.00,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cHJvZHVjdHN8ZW58MHx8MHx8fDA%3D"
  },
  {
    name: "Chanel perfume",
    price: 120.00,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8cHJvZHVjdHN8ZW58MHx8MHx8fDA%3D"
  },
  {
    name: "Chanel handbag",
    price: 500.00,
    image: "https://images.unsplash.com/photo-1641317136661-c3b8bcaeaf72?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGNoYW5lbCUyMGhhbmRiYWd8ZW58MHx8MHx8fDA%3D"
  }
]


async function seedDatabase() {
  try {
    // Clear existing test data
    await sql`
      TRUNCATE TABLE products RESTART IDENTITY;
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