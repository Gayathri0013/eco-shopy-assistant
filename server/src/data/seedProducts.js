const seedProducts = [
  {
    title: 'Organic Cotton T-Shirt',
    description: 'Soft t-shirt made from 100% organic cotton.',
    price: 20,
    category: 'clothes',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80',
    stock: 30,
    isActive: true,
  },
  {
    title: 'Recycled Jacket',
    description: 'Lightweight jacket made from recycled polyester.',
    price: 50,
    category: 'clothes',
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80',
    stock: 18,
    isActive: true,
  },
  {
    title: 'Bamboo Dress',
    description: 'Eco-friendly dress made with bamboo fabric.',
    price: 65,
    category: 'clothes',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80',
    stock: 15,
    isActive: true,
  },
  {
    title: 'Recycled Denim Jeans',
    description: 'Stylish jeans crafted from recycled denim.',
    price: 75,
    category: 'clothes',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80',
    stock: 22,
    isActive: true,
  },
  {
    title: 'Eco Sneakers',
    description: 'Sneakers made with natural materials.',
    price: 120,
    category: 'clothes',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    stock: 25,
    isActive: true,
  },
  {
    title: 'Bamboo Cutting Board',
    description: 'Durable, eco-friendly cutting board made from bamboo.',
    price: 25,
    category: 'homeLiving',
    image: 'https://images.unsplash.com/photo-1592150621744-accd9a3d8b75?auto=format&fit=crop&w=900&q=80',
    stock: 40,
    isActive: true,
  },
  {
    title: 'Organic Cotton Pillow',
    description: 'Soft pillow crafted with organic cotton.',
    price: 35,
    category: 'homeLiving',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
    stock: 28,
    isActive: true,
  },
  {
    title: 'Recycled Glass Vase',
    description: 'Handmade vase from recycled glass.',
    price: 30,
    category: 'homeLiving',
    image: 'https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=900&q=80',
    stock: 17,
    isActive: true,
  },
  {
    title: 'Natural Jute Rug',
    description: 'Eco-friendly rug made from natural jute.',
    price: 45,
    category: 'homeLiving',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80',
    stock: 12,
    isActive: true,
  },
  {
    title: 'Bamboo Utensil Set',
    description: 'Reusable bamboo utensils for everyday use.',
    price: 20,
    category: 'homeLiving',
    image: 'https://images.unsplash.com/photo-1582515073490-39981397c445?auto=format&fit=crop&w=900&q=80',
    stock: 35,
    isActive: true,
  },
  {
    title: 'Natural Skincare Set',
    description: 'Moisturizers with natural ingredients.',
    price: 40,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80',
    stock: 20,
    isActive: true,
  },
  {
    title: 'Eco Jewelry',
    description: 'Handcrafted jewelry from recycled metals.',
    price: 85,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80',
    stock: 14,
    isActive: true,
  },
  {
    title: 'Recycled Sunglasses',
    description: 'Stylish sunglasses made with recycled materials.',
    price: 50,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1577803947579-9fbe39afc7d1?auto=format&fit=crop&w=900&q=80',
    stock: 19,
    isActive: true,
  },
  {
    title: 'Organic Lip Balm',
    description: 'Hydrating lip balm made with organic oils.',
    price: 8,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=80',
    stock: 50,
    isActive: true,
  },
  {
    title: 'Recycled Tote Bag',
    description: 'Reusable tote bag from recycled fabrics.',
    price: 20,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    stock: 42,
    isActive: true,
  },
];

const syncSeedProducts = async (ProductModel) => {
  const existingProducts = await ProductModel.find({});
  const existingTitles = new Set(existingProducts.map((product) => product.title));

  for (const product of seedProducts) {
    if (existingTitles.has(product.title)) {
      await ProductModel.updateOne(
        { title: product.title },
        { $set: {
            description: product.description,
            price: product.price,
            category: product.category,
            image: product.image,
            stock: product.stock,
            isActive: product.isActive,
          }
        }
      );
    } else {
      await ProductModel.create(product);
    }
  }

  const productCount = await ProductModel.countDocuments();
  console.log(`Product catalog synced. Total products: ${productCount}`);
};

module.exports = syncSeedProducts;
