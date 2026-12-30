const dotenv = require('dotenv');
const crypto = require('crypto');
const connectDB = require('./config/db');
const Item = require('./models/Item');
const User = require('./models/User');

dotenv.config();

const initialItems = [
  {
    name: 'Basmati Rice',
    category: 'Grains',
    price: 95,
    stock: 48,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80',
    description: 'Premium long grain basmati rice',
  },
  {
    name: 'Fresh Poha',
    category: 'Grains',
    price: 55,
    stock: 12,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&q=80',
    description: 'Thick flattened rice for breakfast',
  },
  {
    name: 'Sugar',
    category: 'Grains',
    price: 44,
    stock: 15,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1581441363689-1f3c3c414635?w=400&q=80',
    description: 'Refined white crystal sugar',
  },
  {
    name: 'Toor Daal',
    category: 'Grains',
    price: 140,
    stock: 55,
    unit: 'kg',
    image: 'https://images.unsplash.com/photo-1585996746273-4f7c54e5502e?w=400&q=80',
    description: 'Unpolished yellow split pigeon peas',
  },
  {
    name: 'Red Chilli Powder',
    category: 'Spices',
    price: 220,
    stock: 18,
    unit: 'pack',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&q=80',
    description: 'Hot and vibrant Kashmiri chilli powder',
  },
  {
    name: 'Full Cream Milk',
    category: 'Dairy',
    price: 66,
    stock: 14,
    unit: 'L',
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&q=80',
    description: 'Fresh farm full cream milk',
  },
  {
    name: 'Butter Cookies',
    category: 'Snacks',
    price: 40,
    stock: 60,
    unit: 'pack',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&q=80',
    description: 'Crispy bakery butter biscuits',
  },
  {
    name: 'Masala Tea',
    category: 'Beverages',
    price: 160,
    stock: 32,
    unit: 'pack',
    image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&q=80',
    description: 'Strong Assam CTC leaf tea',
  },
  {
    name: 'Bath Soap',
    category: 'Personal Care',
    price: 38,
    stock: 10,
    unit: 'pcs',
    image: 'https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=400&q=80',
    description: 'Moisturizing sandalwood bathing soap',
  },
  {
    name: 'Herbal Shampoo',
    category: 'Personal Care',
    price: 185,
    stock: 25,
    unit: 'pcs',
    image: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=400&q=80',
    description: 'Anti-dandruff aloe vera shampoo 200ml',
  },
  {
    name: 'Sunflower Oil',
    category: 'Household',
    price: 150,
    stock: 42,
    unit: 'L',
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&q=80',
    description: 'Refined cooking sunflower oil',
  },
  {
    name: 'Rolled Oats',
    category: 'Snacks',
    price: 120,
    stock: 50,
    unit: 'pack',
    image: 'https://images.unsplash.com/photo-1614961233913-a5113a4a34ed?w=400&q=80',
    description: 'Healthy wholegrain breakfast oats',
  },
];

const seedDB = async () => {
  try {
    await connectDB();

    // Seed demo user if not exists
    const demoEmail = 'demo@store.com';
    const existingUser = await User.findOne({ email: demoEmail });
    if (!existingUser) {
      const salt = crypto.randomBytes(16).toString('hex');
      const hash = crypto.scryptSync('123456', salt, 64).toString('hex');
      await User.create({
        name: 'Ashish',
        shopName: 'Ashish General Store',
        email: demoEmail,
        passwordHash: hash,
        passwordSalt: salt,
        role: 'owner',
      });
      console.log('Demo user created: demo@store.com / 123456');
    }

    await Item.deleteMany({});
    await Item.insertMany(initialItems);
    console.log(`Database seeded with ${initialItems.length} general store items!`);
    process.exit(0);
  } catch (error) {
    console.error(`Seed error: ${error.message}`);
    process.exit(1);
  }
};

seedDB();
