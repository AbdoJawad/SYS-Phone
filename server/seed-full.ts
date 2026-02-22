#!/usr/bin/env tsx

import 'dotenv/config';
import { db } from './db';
import { adminUsers, users, products, heroSlides, spareParts } from '@shared/schema';
import bcrypt from 'bcryptjs';

async function seed() {
  console.log('🌱 Starting database seeding...\n');

  try {
    // 1. Add Admin user
    console.log('👤 Adding admin user...');
    const hashedAdminPassword = await bcrypt.hash('admin1234', 10);
    await db.insert(adminUsers).values({
      username: 'admin',
      password: hashedAdminPassword,
    });
    console.log('✅ Admin user added (username: admin, password: admin1234)');

    // 2. Add test user
    console.log('\n👤 Adding test user...');
    const hashedUserPassword = await bcrypt.hash('user123', 10);
    await db.insert(users).values({
      username: 'testuser',
      email: 'test@sysphone.com',
      password: hashedUserPassword,
      firstName: 'Test',
      lastName: 'User',
    });
    console.log('✅ Test user added (email: test@sysphone.com, password: user123)');

    // 3. Add Hero slides
    console.log('\n🎨 Adding hero slides...');
    await db.insert(heroSlides).values([
      {
        title: 'Smartphones reconditionnés',
        description: 'Économisez jusqu\'à 50% sur les smartphones premium',
        badge: 'Nouveauté',
        imageUrl: '/images/hero-phone.jpg',
        order: 1,
        isActive: true,
      },
      {
        title: 'Réparation express',
        description: 'Réparation en 24h avec garantie 6 mois',
        badge: 'Service rapide',
        imageUrl: '/images/hero-repair.jpg',
        order: 2,
        isActive: true,
      },
      {
        title: 'Pièces détachées',
        description: 'Large choix de pièces détachées de qualité',
        badge: 'Meilleur prix',
        imageUrl: '/images/hero-parts.jpg',
        order: 3,
        isActive: true,
      },
    ]);
    console.log('✅ 3 hero slides added');

    // 4. Add products
    console.log('\n📱 Adding products...');
    await db.insert(products).values([
      {
        name: 'iPhone 13 128GB',
        description: 'iPhone 13 reconditionné en excellent état. Batterie neuve, garantie 12 mois.',
        price: '599.00',
        category: 'Smartphone',
        brand: 'Apple',
        condition: 'Excellent',
        stock: 15,
        imageUrl: 'https://images.unsplash.com/photo-1632633173522-58ef8f3ad0bc?w=800',
      },
      {
        name: 'Samsung Galaxy S23',
        description: 'Samsung Galaxy S23 comme neuf. Écran impeccable, garantie 12 mois.',
        price: '649.00',
        category: 'Smartphone',
        brand: 'Samsung',
        condition: 'Comme neuf',
        stock: 12,
        imageUrl: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800',
      },
      {
        name: 'MacBook Pro 13" M1',
        description: 'MacBook Pro M1 reconditionné. Performances exceptionnelles, garantie 12 mois.',
        price: '899.00',
        category: 'Ordinateur',
        brand: 'Apple',
        condition: 'Très bon',
        stock: 8,
        imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800',
      },
      {
        name: 'PlayStation 5',
        description: 'PS5 reconditionnée avec manette. Testée et garantie 12 mois.',
        price: '449.00',
        category: 'Console',
        brand: 'Sony',
        condition: 'Excellent',
        stock: 5,
        imageUrl: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800',
      },
      {
        name: 'AirPods Pro 2',
        description: 'AirPods Pro 2 reconditionnés. Réduction de bruit active, garantie 6 mois.',
        price: '189.00',
        category: 'Accessoires',
        brand: 'Apple',
        condition: 'Excellent',
        stock: 20,
        imageUrl: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=800',
      },
    ]);
    console.log('✅ 5 products added');

    // 5. Add spare parts
    console.log('\n🔧 Adding spare parts...');
    await db.insert(spareParts).values([
      {
        name: 'Écran LCD iPhone 13',
        category: 'Smartphone',
        type: 'Écran',
        imageUrl: 'https://images.unsplash.com/photo-1592286927505-b7c7ff0a5875?w=600',
        price: '89.00',
        originalPrice: '119.00',
        compatibility: 'iPhone 13, iPhone 14',
        inStock: true,
        stockQuantity: 25,
        description: 'Écran LCD de remplacement haute qualité pour iPhone 13 et 14.',
      },
      {
        name: 'Batterie Samsung Galaxy S23',
        category: 'Smartphone',
        type: 'Batterie',
        imageUrl: 'https://images.unsplash.com/photo-1609592783224-951d380d4b32?w=600',
        price: '35.00',
        originalPrice: '49.00',
        compatibility: 'Galaxy S23, S23+',
        inStock: true,
        stockQuantity: 45,
        description: 'Batterie haute capacité pour Galaxy S23.',
      },
      {
        name: 'Écran MacBook Pro 13"',
        category: 'Ordinateur',
        type: 'Écran',
        imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600',
        price: '299.00',
        originalPrice: '399.00',
        compatibility: 'MacBook Pro 13" 2020-2022',
        inStock: true,
        stockQuantity: 8,
        description: 'Écran Retina complet pour MacBook Pro 13".',
      },
    ]);
    console.log('✅ 3 spare parts added');

    console.log('\n🎉 All data seeded successfully!');
    console.log('\n📋 Summary:');
    console.log('  - 1 Admin user');
    console.log('  - 1 Test user');
    console.log('  - 3 Hero slides');
    console.log('  - 5 Products');
    console.log('  - 3 Spare parts');
    
  } catch (error) {
    console.error('\n❌ Error seeding database:', error);
    throw error;
  }
}

seed()
  .then(() => {
    console.log('\n✅ Seed completed successfully!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n❌ Seed failed:', error);
    process.exit(1);
  });