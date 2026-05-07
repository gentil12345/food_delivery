const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Food = require('./models/Food');

dotenv.config();

const foods = [
  { name: 'Classic Burger', description: 'Juicy beef patty with lettuce, tomato, and special sauce', price: 12.99, category: 'Burger', rating: 4.5, numReviews: 120, preparationTime: 20, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400' },
  { name: 'Margherita Pizza', description: 'Classic pizza with tomato sauce, mozzarella, and fresh basil', price: 14.99, category: 'Pizza', rating: 4.7, numReviews: 200, preparationTime: 25, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400' },
  { name: 'Chicken Alfredo Pasta', description: 'Creamy alfredo sauce with grilled chicken and fettuccine', price: 13.99, category: 'Pasta', rating: 4.3, numReviews: 85, preparationTime: 20, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400' },
  { name: 'Salmon Sushi Roll', description: 'Fresh salmon with avocado and cucumber in seasoned rice', price: 16.99, category: 'Sushi', rating: 4.8, numReviews: 150, preparationTime: 15, image: 'https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=400' },
  { name: 'Caesar Salad', description: 'Crispy romaine lettuce with caesar dressing, croutons, and parmesan', price: 9.99, category: 'Salad', rating: 4.2, numReviews: 60, preparationTime: 10, image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400' },
  { name: 'Chocolate Lava Cake', description: 'Warm chocolate cake with a gooey molten center, served with ice cream', price: 7.99, category: 'Dessert', rating: 4.9, numReviews: 300, preparationTime: 15, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400' },
  { name: 'Grilled Chicken Wings', description: 'Crispy chicken wings with your choice of sauce', price: 11.99, category: 'Chicken', rating: 4.6, numReviews: 180, preparationTime: 25, image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400' },
  { name: 'Mango Smoothie', description: 'Fresh mango blended with yogurt and honey', price: 5.99, category: 'Drinks', rating: 4.4, numReviews: 90, preparationTime: 5, image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=400' },
  { name: 'Shrimp Tacos', description: 'Grilled shrimp with cabbage slaw and chipotle mayo in corn tortillas', price: 13.49, category: 'Seafood', rating: 4.5, numReviews: 110, preparationTime: 20, image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400' },
  { name: 'Veggie Buddha Bowl', description: 'Quinoa, roasted veggies, avocado, and tahini dressing', price: 10.99, category: 'Vegetarian', rating: 4.3, numReviews: 75, preparationTime: 15, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400' },
  { name: 'BBQ Bacon Burger', description: 'Double beef patty with crispy bacon, BBQ sauce, and cheddar', price: 15.99, category: 'Burger', rating: 4.7, numReviews: 140, preparationTime: 22, image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400' },
  { name: 'Pepperoni Pizza', description: 'Classic pepperoni pizza with extra cheese and tomato sauce', price: 15.99, category: 'Pizza', rating: 4.6, numReviews: 220, preparationTime: 25, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400' },
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    await Food.deleteMany();
    await User.deleteMany();

    await Food.insertMany(foods);
    console.log('✅ Foods seeded');

    // Create admin user
    await User.create({
      name: 'Admin User',
      email: 'admin@fooddelivery.com',
      password: 'admin123',
      role: 'admin',
      phone: '1234567890',
      address: '123 Admin Street',
    });

    // Create test user
    await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'user123',
      role: 'user',
      phone: '9876543210',
      address: '456 User Avenue',
    });

    console.log('✅ Users seeded');
    console.log('\n📋 Login Credentials:');
    console.log('Admin: admin@fooddelivery.com / admin123');
    console.log('User:  john@example.com / user123');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeder error:', error.message);
    process.exit(1);
  }
};

seedData();
