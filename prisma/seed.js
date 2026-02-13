const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Admin
  const hashedPassword = await bcrypt.hash('SamaShaheed@123', 10);
  await prisma.admin.upsert({
    where: { email: 'mdealzlk@gmail.com' },
    update: {
      password: hashedPassword, // Ensure password is updated if user exists
    },
    create: {
      email: 'mdealzlk@gmail.com',
      password: hashedPassword,
    },
  });

  // Products
  // Categories
  const categories = ['Audio', 'Chargers', 'Cases', 'Accessories'];
  const catMap = {}; // name -> id

  for (const catName of categories) {
    const cat = await prisma.category.upsert({
      where: { name: catName },
      update: {},
      create: { name: catName, image: `https://placehold.co/100x100?text=${catName}` }
    });
    catMap[catName] = cat.id;
  }

  // Products
  const products = [
    {
      productNumber: 'SP001',
      name: 'Super Bass Earbuds',
      description: 'High quality wireless earbuds with noise cancellation.',
      price: 4500.00,
      stock: 15,
      categoryId: catMap['Audio'],
      image: 'https://placehold.co/600x400?text=Earbuds'
    },
    {
      productNumber: 'CH002',
      name: 'Fast Charger 20W',
      description: 'USB-C Fast Charger compatible with iPhone and Android.',
      price: 2200.00,
      stock: 50,
      categoryId: catMap['Chargers'],
      image: 'https://placehold.co/600x400?text=Charger'
    },
    {
      productNumber: 'CC003',
      name: 'Transparent Case iPhone 15',
      description: 'Shockproof transparent case for maximum protection.',
      price: 850.00,
      stock: 0, // SOLD OUT TEST
      categoryId: catMap['Cases'],
      image: 'https://placehold.co/600x400?text=Case'
    }
  ];

  for (const p of products) {
    await prisma.product.upsert({
      where: { productNumber: p.productNumber },
      update: {}, // Don't overwrite if exists, unless we want to enforce schema.
      create: p,
    });
  }

  // Offers
  await prisma.offer.create({
    data: {
      title: 'Buy 1 Get 1 Free on Cases',
      description: 'Limited time offer for all transparent cases.',
      image: 'https://placehold.co/800x300?text=Offer+Banner'
    }
  });

  console.log('✅ Seed complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
