import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

import connectDB from './config/db.js';
import User from './models/User.js';
import Brand from './models/Brand.js';
import Category from './models/Category.js';
import Product from './models/Product.js';
import Inventory from './models/Inventory.js';
import Supplier from './models/Supplier.js';
import PurchaseOrder from './models/PurchaseOrder.js';
import Review from './models/Review.js';
import logger from './utils/logger.js';

const seed = async () => {
  try {
    await connectDB();
    logger.info('Seeding database...');

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Brand.deleteMany({}),
      Category.deleteMany({}),
      Product.deleteMany({}),
      Inventory.deleteMany({}),
      Supplier.deleteMany({}),
      PurchaseOrder.deleteMany({}),
      Review.deleteMany({}),
    ]);
    logger.info('Cleared existing data');

    // ── Users ─────────────────────────────────────
    const admin = await User.create({
      firstName: 'Admin',
      lastName: 'User',
      email: 'admin@brandbazaar.com',
      password: 'admin123',
      role: 'admin',
      loyaltyPoints: 5000,
    });

    const customer = await User.create({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      password: 'password123',
      role: 'customer',
      loyaltyPoints: 2450,
      memberSince: new Date('2021-01-15'),
      addresses: [{
        fullName: 'John Doe',
        phone: '+1 (800) BAZAAR',
        addressLine1: '123 Main Street',
        city: 'Mumbai',
        state: 'Maharashtra',
        zipCode: '400001',
        country: 'India',
        isDefault: true,
      }],
    });
    logger.info('Users created');

    // ── Brands ────────────────────────────────────
    const freshNaps = await Brand.create({
      name: 'FreshNaps',
      slug: 'freshnaps',
      description: 'Premium home solutions for sleep comfort. Quality craftsmanship for every room.',
      color: '#22c55e',
      tagline: 'Wake Up Recharged. Every Single Day.',
    });

    const royalMarwadi = await Brand.create({
      name: 'Royal Marwadi',
      slug: 'royal-marwadi',
      description: 'Heritage furniture and home decor. Hand-carved premium wooden furniture.',
      color: '#7c3aed',
      tagline: 'Heritage Craftsmanship for Modern Living.',
    });
    logger.info('Brands created');

    // ── Categories ────────────────────────────────
    const fnCategories = await Category.insertMany([
      { name: 'Mattresses', slug: 'mattresses', brand: freshNaps._id, image: 'https://images.unsplash.com/photo-1631049035182-249067d7618e?w=400', description: 'Orthopedic & memory foam mattresses' },
      { name: 'Pillows', slug: 'pillows', brand: freshNaps._id, image: 'https://images.unsplash.com/photo-1592789705501-f9ae4278a9c9?w=400', description: 'Bamboo & memory foam pillows' },
      { name: 'Bedsheets', slug: 'bedsheets', brand: freshNaps._id, image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400', description: 'Egyptian cotton bedsheets' },
      { name: 'Bedding Accessories', slug: 'bedding-accessories', brand: freshNaps._id, image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400', description: 'Weighted blankets, toppers & more' },
    ]);

    const rmCategories = await Category.insertMany([
      { name: 'Living Room', slug: 'living-room', brand: royalMarwadi._id, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400', description: 'Sofas, tables & display units' },
      { name: 'Dining Sets', slug: 'dining-sets', brand: royalMarwadi._id, image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=400', description: 'Heritage dining tables & chairs' },
      { name: 'Bedroom Furniture', slug: 'bedroom-furniture', brand: royalMarwadi._id, image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400', description: 'Beds, dressers & wardrobes' },
      { name: 'Home Decor', slug: 'home-decor', brand: royalMarwadi._id, image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400', description: 'Rajasthani brass, rugs & mirrors' },
    ]);
    logger.info('Categories created');

    // ── FreshNaps Products ────────────────────────
    const fnProducts = await Product.insertMany([
      {
        name: 'Hybrid Dream Cloud Mattress',
        slug: 'hybrid-dream-cloud-mattress',
        description: 'Experience the perfect blend of comfort and support with our Hybrid Dream Cloud Mattress. Featuring memory foam layers and individually wrapped pocket coils for superior motion isolation.',
        shortDescription: 'Premium hybrid mattress with memory foam & pocket coils',
        brand: freshNaps._id,
        category: fnCategories[0]._id,
        price: 1299,
        compareAtPrice: 1599,
        images: [
          { url: 'https://images.unsplash.com/photo-1631049035182-249067d7618e?w=800', alt: 'Hybrid mattress front', isPrimary: true },
          { url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800', alt: 'Mattress side view' },
        ],
        variants: [
          { name: 'Twin', sku: 'FN-HDC-TWIN', price: 799, attributes: [{ key: 'Size', value: 'Twin' }], stock: 25 },
          { name: 'Queen', sku: 'FN-HDC-QUEEN', price: 1099, attributes: [{ key: 'Size', value: 'Queen' }], stock: 40 },
          { name: 'King Size / 12-inch', sku: 'FN-HDC-KING', price: 1299, attributes: [{ key: 'Size', value: 'King' }], stock: 30 },
          { name: 'California King', sku: 'FN-HDC-CKING', price: 1399, attributes: [{ key: 'Size', value: 'California King' }], stock: 15 },
        ],
        variantAttributes: ['Size'],
        specifications: [
          { key: 'Material', value: 'Memory Foam + Pocket Coils' },
          { key: 'Thickness', value: '12 inches' },
          { key: 'Firmness', value: 'Medium' },
          { key: 'Warranty', value: '10 Years' },
          { key: 'Certified By', value: 'CertiPUR-US' },
        ],
        features: ['Cooling gel-infused foam', 'Edge-to-edge support', 'Motion isolation', 'Breathable cover'],
        tags: ['mattress', 'hybrid', 'memory foam', 'best seller'],
        isFeatured: true,
        isBestSeller: true,
        ratingsAverage: 4.8,
        ratingsCount: 156,
        freeShipping: true,
        shippingNote: 'Enjoy FREE WHITE GLOVE DELIVERY on all mattress orders over $1,500. Our experts will install and remove old items.',
        warranty: '10 Year Limited Warranty',
        certifications: ['CertiPUR-US', 'OEKO-TEX'],
        weight: 45,
        dimensions: { length: 80, width: 76, height: 12 },
      },
      {
        name: 'Cool-Gel Memory Pillow',
        slug: 'cool-gel-memory-pillow',
        description: 'Sleep cooler with our advanced gel-infused memory foam pillow. Ergonomic contour design supports your neck and spine alignment for restful sleep.',
        shortDescription: 'Gel-infused memory foam pillow for cool, comfortable sleep',
        brand: freshNaps._id,
        category: fnCategories[1]._id,
        price: 149,
        compareAtPrice: 199,
        images: [
          { url: 'https://images.unsplash.com/photo-1592789705501-f9ae4278a9c9?w=800', alt: 'Memory pillow', isPrimary: true },
        ],
        variants: [
          { name: 'Standard', sku: 'FN-CGM-STD', price: 149, attributes: [{ key: 'Size', value: 'Standard' }], stock: 100 },
          { name: 'Set of 2', sku: 'FN-CGM-SET2', price: 249, attributes: [{ key: 'Size', value: 'Set of 2' }], stock: 50 },
          { name: 'King', sku: 'FN-CGM-KING', price: 179, attributes: [{ key: 'Size', value: 'King' }], stock: 60 },
        ],
        variantAttributes: ['Size'],
        specifications: [
          { key: 'Material', value: 'Gel-infused Memory Foam' },
          { key: 'Cover', value: 'Bamboo Fiber' },
        ],
        features: ['Cooling gel technology', 'Hypoallergenic', 'Machine washable cover'],
        tags: ['pillow', 'memory foam', 'cooling'],
        isFeatured: true,
        isBestSeller: true,
        ratingsAverage: 4.6,
        ratingsCount: 89,
        freeShipping: false,
        warranty: '3 Year Warranty',
        weight: 1.2,
      },
      {
        name: 'Egyptian Cotton Sheet Set',
        slug: 'egyptian-cotton-sheet-set',
        description: '800 thread count Egyptian cotton sheets. Luxuriously soft and breathable for the ultimate sleeping experience.',
        shortDescription: '800TC Egyptian cotton luxury sheet set',
        brand: freshNaps._id,
        category: fnCategories[2]._id,
        price: 189,
        compareAtPrice: 249,
        images: [
          { url: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800', alt: 'Cotton sheets', isPrimary: true },
        ],
        variants: [
          { name: 'Twin / White', sku: 'FN-ECS-TW', price: 129, attributes: [{ key: 'Size', value: 'Twin' }, { key: 'Color', value: 'White' }], stock: 45 },
          { name: 'Queen / White', sku: 'FN-ECS-QW', price: 189, attributes: [{ key: 'Size', value: 'Queen' }, { key: 'Color', value: 'White' }], stock: 60 },
          { name: 'King / Ivory', sku: 'FN-ECS-KI', price: 219, attributes: [{ key: 'Size', value: 'King' }, { key: 'Color', value: 'Ivory' }], stock: 30 },
          { name: 'Queen / Grey', sku: 'FN-ECS-QG', price: 189, attributes: [{ key: 'Size', value: 'Queen' }, { key: 'Color', value: 'Grey' }], stock: 40 },
        ],
        variantAttributes: ['Size', 'Color'],
        specifications: [
          { key: 'Thread Count', value: '800 TC' },
          { key: 'Material', value: '100% Egyptian Cotton' },
        ],
        features: ['Sateen weave', 'Deep pocket fit', 'OEKO-TEX certified'],
        tags: ['bedsheets', 'egyptian cotton', 'luxury'],
        isFeatured: true,
        ratingsAverage: 4.7,
        ratingsCount: 67,
        freeShipping: true,
        weight: 2.5,
      },
      {
        name: 'Soft-Touch Quilted Mattress Topper',
        slug: 'soft-touch-quilted-mattress-topper',
        description: 'Transform any mattress with our plush quilted topper. 3-inch thick memory foam core with a soft microfiber cover.',
        shortDescription: '3-inch quilted memory foam mattress topper',
        brand: freshNaps._id,
        category: fnCategories[0]._id,
        price: 299,
        compareAtPrice: 399,
        images: [
          { url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800', alt: 'Mattress topper', isPrimary: true },
        ],
        variants: [
          { name: 'Queen', sku: 'FN-SQT-Q', price: 299, attributes: [{ key: 'Size', value: 'Queen' }], stock: 35 },
          { name: 'King', sku: 'FN-SQT-K', price: 349, attributes: [{ key: 'Size', value: 'King' }], stock: 20 },
        ],
        variantAttributes: ['Size'],
        features: ['3-inch memory foam', 'Elastic straps', 'Machine washable'],
        tags: ['topper', 'mattress', 'memory foam'],
        isBestSeller: true,
        ratingsAverage: 4.5,
        ratingsCount: 43,
        weight: 8,
      },
      {
        name: 'Weighted Comfort Blanket',
        slug: 'weighted-comfort-blanket',
        description: 'Our premium weighted blanket uses evenly distributed glass microbeads to provide gentle, calming pressure for deeper sleep.',
        shortDescription: 'Glass microbead weighted blanket for deeper sleep',
        brand: freshNaps._id,
        category: fnCategories[3]._id,
        price: 129,
        compareAtPrice: 179,
        images: [
          { url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800', alt: 'Weighted blanket', isPrimary: true },
        ],
        variants: [
          { name: '15 lbs', sku: 'FN-WCB-15', price: 129, attributes: [{ key: 'Weight', value: '15 lbs' }], stock: 50 },
          { name: '20 lbs', sku: 'FN-WCB-20', price: 149, attributes: [{ key: 'Weight', value: '20 lbs' }], stock: 35 },
          { name: '25 lbs', sku: 'FN-WCB-25', price: 169, attributes: [{ key: 'Weight', value: '25 lbs' }], stock: 20 },
        ],
        variantAttributes: ['Weight'],
        tags: ['blanket', 'weighted', 'sleep'],
        ratingsAverage: 4.4,
        ratingsCount: 38,
        weight: 7,
      },
      {
        name: 'Bamboo Fiber Pillow Set',
        slug: 'bamboo-fiber-pillow-set',
        description: 'Naturally hypoallergenic bamboo pillows that stay cool all night. Anti-microbial and moisture-wicking.',
        shortDescription: 'Hypoallergenic bamboo fiber pillow set',
        brand: freshNaps._id,
        category: fnCategories[1]._id,
        price: 89,
        compareAtPrice: 129,
        images: [
          { url: 'https://images.unsplash.com/photo-1592789705501-f9ae4278a9c9?w=800', alt: 'Bamboo pillows', isPrimary: true },
        ],
        variants: [
          { name: 'Standard / Set of 2', sku: 'FN-BFP-S2', price: 89, attributes: [{ key: 'Size', value: 'Standard' }], stock: 70 },
          { name: 'King / Set of 2', sku: 'FN-BFP-K2', price: 109, attributes: [{ key: 'Size', value: 'King' }], stock: 40 },
        ],
        variantAttributes: ['Size'],
        tags: ['pillow', 'bamboo', 'hypoallergenic'],
        isFeatured: true,
        ratingsAverage: 4.3,
        ratingsCount: 55,
        weight: 1.5,
      },
    ]);
    logger.info('FreshNaps products created');

    // ── Royal Marwadi Products ────────────────────
    const rmProducts = await Product.insertMany([
      {
        name: 'The Maharaja Sheesham Wood Dining Set',
        slug: 'maharaja-sheesham-dining-set',
        description: 'A masterpiece of heritage craftsmanship. Hand-carved from premium Sheesham wood with royal floral motifs and a high-gloss mahogany finish.',
        shortDescription: 'Hand-carved Sheesham wood dining set with royal motifs',
        brand: royalMarwadi._id,
        category: rmCategories[1]._id,
        price: 2450,
        compareAtPrice: 2999,
        images: [
          { url: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800', alt: 'Sheesham dining set', isPrimary: true },
          { url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800', alt: 'Set with sofa context' },
        ],
        variants: [
          { name: '4-Seater / Natural Sheesham', sku: 'RM-MSD-4NS', price: 2450, attributes: [{ key: 'Capacity', value: '4-Seater' }, { key: 'Wood Finish', value: 'Natural Sheesham' }], stock: 8 },
          { name: '6-Seater / Natural Sheesham', sku: 'RM-MSD-6NS', price: 3200, attributes: [{ key: 'Capacity', value: '6-Seater' }, { key: 'Wood Finish', value: 'Natural Sheesham' }], stock: 5 },
          { name: '4-Seater / Dark Walnut', sku: 'RM-MSD-4DW', price: 2650, attributes: [{ key: 'Capacity', value: '4-Seater' }, { key: 'Wood Finish', value: 'Dark Walnut' }], stock: 6 },
          { name: '6-Seater / Mahogany', sku: 'RM-MSD-6MH', price: 3500, attributes: [{ key: 'Capacity', value: '6-Seater' }, { key: 'Wood Finish', value: 'Mahogany' }], stock: 3 },
          { name: '8-Seater / Natural Sheesham', sku: 'RM-MSD-8NS', price: 4200, attributes: [{ key: 'Capacity', value: '8-Seater' }, { key: 'Wood Finish', value: 'Natural Sheesham' }], stock: 2 },
        ],
        variantAttributes: ['Capacity', 'Wood Finish'],
        specifications: [
          { key: 'Material', value: 'Solid Sheesham Wood' },
          { key: 'Table Dimensions', value: '72" L x 36" W x 30" H' },
          { key: 'Chair Height', value: '43 Inches' },
          { key: 'Style', value: 'Traditional Rajasthani' },
          { key: 'Certified By', value: 'QualityStandard®' },
        ],
        features: ['Hand-carved detailing', 'Termite resistant', 'Natural wood grain', 'Sturdy construction'],
        tags: ['dining', 'sheesham', 'traditional', 'best seller'],
        isFeatured: true,
        isBestSeller: true,
        ratingsAverage: 4.9,
        ratingsCount: 90,
        freeShipping: true,
        shippingNote: 'Free white glove delivery with assembly',
        warranty: '5 Year Warranty',
        certifications: ['QualityStandard®'],
        weight: 85,
        dimensions: { length: 72, width: 36, height: 30 },
      },
      {
        name: 'Heritage Teak Buffet',
        slug: 'heritage-teak-buffet',
        description: 'Stunning teak wood buffet with hand-carved Rajasthani patterns. Perfect for your dining or living room.',
        shortDescription: 'Hand-carved teak wood buffet cabinet',
        brand: royalMarwadi._id,
        category: rmCategories[0]._id,
        price: 1250,
        compareAtPrice: 1600,
        images: [
          { url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800', alt: 'Teak buffet', isPrimary: true },
        ],
        variants: [
          { name: 'Natural Teak', sku: 'RM-HTB-NT', price: 1250, attributes: [{ key: 'Finish', value: 'Natural Teak' }], stock: 10 },
          { name: 'Dark Walnut', sku: 'RM-HTB-DW', price: 1350, attributes: [{ key: 'Finish', value: 'Dark Walnut' }], stock: 7 },
        ],
        variantAttributes: ['Finish'],
        tags: ['buffet', 'teak', 'storage'],
        isFeatured: true,
        ratingsAverage: 4.7,
        ratingsCount: 32,
        freeShipping: true,
        warranty: '5 Year Warranty',
        weight: 55,
      },
      {
        name: 'Imperial Velvet Chairs (Pair)',
        slug: 'imperial-velvet-chairs-pair',
        description: 'Elegant velvet upholstered chairs with Sheesham wood frame. Rich royal blue velvet with gold accent nailheads.',
        shortDescription: 'Royal velvet upholstered accent chairs, set of 2',
        brand: royalMarwadi._id,
        category: rmCategories[0]._id,
        price: 450,
        compareAtPrice: 599,
        images: [
          { url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800', alt: 'Velvet chairs', isPrimary: true },
        ],
        variants: [
          { name: 'Royal Blue', sku: 'RM-IVC-RB', price: 450, attributes: [{ key: 'Color', value: 'Royal Blue' }], stock: 15 },
          { name: 'Emerald Green', sku: 'RM-IVC-EG', price: 450, attributes: [{ key: 'Color', value: 'Emerald Green' }], stock: 12 },
          { name: 'Burgundy', sku: 'RM-IVC-BG', price: 450, attributes: [{ key: 'Color', value: 'Burgundy' }], stock: 8 },
        ],
        variantAttributes: ['Color'],
        tags: ['chairs', 'velvet', 'accent'],
        isBestSeller: true,
        ratingsAverage: 4.6,
        ratingsCount: 45,
        weight: 18,
      },
      {
        name: 'Rajput Brass Centerpiece',
        slug: 'rajput-brass-centerpiece',
        description: 'Handcrafted brass centerpiece inspired by traditional Rajasthani designs. A stunning conversation piece for your home.',
        shortDescription: 'Handcrafted Rajasthani brass decorative centerpiece',
        brand: royalMarwadi._id,
        category: rmCategories[3]._id,
        price: 85,
        compareAtPrice: 120,
        images: [
          { url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800', alt: 'Brass centerpiece', isPrimary: true },
        ],
        variants: [
          { name: 'Small (8")', sku: 'RM-RBC-SM', price: 85, attributes: [{ key: 'Size', value: 'Small (8")' }], stock: 30 },
          { name: 'Large (12")', sku: 'RM-RBC-LG', price: 145, attributes: [{ key: 'Size', value: 'Large (12")' }], stock: 20 },
        ],
        variantAttributes: ['Size'],
        tags: ['decor', 'brass', 'rajasthani'],
        isFeatured: true,
        ratingsAverage: 4.8,
        ratingsCount: 28,
        weight: 2.5,
      },
      {
        name: 'Traditional Hand-Woven Rug',
        slug: 'traditional-hand-woven-rug',
        description: 'Artisan hand-woven rug featuring traditional Rajasthani patterns. Made with premium wool and natural dyes.',
        shortDescription: 'Artisan hand-woven wool rug with traditional patterns',
        brand: royalMarwadi._id,
        category: rmCategories[3]._id,
        price: 550,
        compareAtPrice: 750,
        images: [
          { url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800', alt: 'Hand-woven rug', isPrimary: true },
        ],
        variants: [
          { name: '5x7 ft', sku: 'RM-THR-57', price: 550, attributes: [{ key: 'Size', value: '5x7 ft' }], stock: 12 },
          { name: '8x10 ft', sku: 'RM-THR-810', price: 899, attributes: [{ key: 'Size', value: '8x10 ft' }], stock: 8 },
        ],
        variantAttributes: ['Size'],
        tags: ['rug', 'hand-woven', 'traditional'],
        ratingsAverage: 4.5,
        ratingsCount: 19,
        weight: 12,
      },
      {
        name: 'Jodhpur Palace Bed Frame',
        slug: 'jodhpur-palace-bed-frame',
        description: 'Luxurious hand-carved Sheesham wood bed frame inspired by the palaces of Jodhpur. Features intricate jali work and a rich honey finish.',
        shortDescription: 'Hand-carved Sheesham palace-style bed frame',
        brand: royalMarwadi._id,
        category: rmCategories[2]._id,
        price: 1899,
        compareAtPrice: 2499,
        images: [
          { url: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800', alt: 'Palace bed frame', isPrimary: true },
        ],
        variants: [
          { name: 'Queen / Honey', sku: 'RM-JPB-QH', price: 1899, attributes: [{ key: 'Size', value: 'Queen' }, { key: 'Finish', value: 'Honey' }], stock: 6 },
          { name: 'King / Honey', sku: 'RM-JPB-KH', price: 2199, attributes: [{ key: 'Size', value: 'King' }, { key: 'Finish', value: 'Honey' }], stock: 4 },
          { name: 'King / Dark Walnut', sku: 'RM-JPB-KDW', price: 2299, attributes: [{ key: 'Size', value: 'King' }, { key: 'Finish', value: 'Dark Walnut' }], stock: 3 },
        ],
        variantAttributes: ['Size', 'Finish'],
        tags: ['bed', 'sheesham', 'palace', 'luxury'],
        isFeatured: true,
        isBestSeller: true,
        ratingsAverage: 4.9,
        ratingsCount: 24,
        freeShipping: true,
        warranty: '10 Year Warranty',
        weight: 95,
      },
    ]);
    logger.info('Royal Marwadi products created');

    const allProducts = [...fnProducts, ...rmProducts];

    // ── Inventory ─────────────────────────────────
    const inventoryItems = [];
    for (const product of allProducts) {
      for (const variant of product.variants) {
        inventoryItems.push({
          product: product._id,
          sku: variant.sku,
          variantName: variant.name,
          stockLevel: variant.stock || Math.floor(Math.random() * 100),
          reserved: Math.floor(Math.random() * 5),
          reorderPoint: 10,
          reorderQuantity: 50,
          costPrice: Math.round(variant.price * 0.4),
          lastRestocked: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
        });
      }
    }
    await Inventory.insertMany(inventoryItems);
    logger.info(`Inventory items created: ${inventoryItems.length}`);

    // ── Suppliers ─────────────────────────────────
    const suppliers = await Supplier.insertMany([
      {
        name: 'SleepTech Manufacturing',
        code: 'SUP-001',
        contactPerson: 'Rajesh Kumar',
        email: 'rajesh@sleeptech.in',
        phone: '+91-9876543210',
        address: { addressLine1: '45 Industrial Area', city: 'Jodhpur', state: 'Rajasthan', zipCode: '342001', country: 'India' },
        brands: [freshNaps._id],
        products: fnProducts.map(p => p._id),
        rating: 4.5,
        leadTimeDays: 7,
        paymentTerms: 'Net 30',
      },
      {
        name: 'Heritage Woodcraft Co.',
        code: 'SUP-002',
        contactPerson: 'Amit Singh',
        email: 'amit@heritagewood.in',
        phone: '+91-9876543211',
        address: { addressLine1: '12 Artisan Lane', city: 'Jaipur', state: 'Rajasthan', zipCode: '302001', country: 'India' },
        brands: [royalMarwadi._id],
        products: rmProducts.map(p => p._id),
        rating: 4.8,
        leadTimeDays: 14,
        paymentTerms: 'Net 45',
      },
      {
        name: 'Premium Fabrics Ltd.',
        code: 'SUP-003',
        contactPerson: 'Priya Sharma',
        email: 'priya@premiumfab.in',
        phone: '+91-9876543212',
        address: { addressLine1: '78 Textile Road', city: 'Surat', state: 'Gujarat', zipCode: '395001', country: 'India' },
        brands: [freshNaps._id],
        rating: 4.3,
        leadTimeDays: 5,
        paymentTerms: 'Net 15',
      },
    ]);
    logger.info('Suppliers created');

    // ── Purchase Orders ───────────────────────────
    await PurchaseOrder.insertMany([
      {
        poNumber: 'PO-1001',
        supplier: suppliers[0]._id,
        items: [{
          product: fnProducts[0]._id,
          variantSku: 'FN-HDC-KING',
          quantity: 50,
          unitCost: 520,
          totalCost: 26000,
          receivedQuantity: 50,
        }],
        status: 'received',
        totalAmount: 26000,
        orderDate: new Date('2024-01-15'),
        expectedDate: new Date('2024-01-22'),
        receivedDate: new Date('2024-01-20'),
        createdBy: admin._id,
      },
      {
        poNumber: 'PO-1002',
        supplier: suppliers[1]._id,
        items: [{
          product: rmProducts[0]._id,
          variantSku: 'RM-MSD-4NS',
          quantity: 10,
          unitCost: 980,
          totalCost: 9800,
        }],
        status: 'shipped',
        totalAmount: 9800,
        orderDate: new Date('2024-02-01'),
        expectedDate: new Date('2024-02-15'),
        createdBy: admin._id,
      },
    ]);
    logger.info('Purchase orders created');

    // ── Sample Reviews ────────────────────────────
    await Review.insertMany([
      {
        user: customer._id,
        product: fnProducts[0]._id,
        rating: 5,
        title: 'Best mattress I\'ve ever slept on',
        comment: 'The Hybrid Dream Cloud is absolutely incredible. I wake up feeling refreshed every morning. The cooling gel really does work!',
        isVerifiedPurchase: true,
      },
      {
        user: customer._id,
        product: rmProducts[0]._id,
        rating: 5,
        title: 'Stunning craftsmanship',
        comment: 'The Sheesham dining set is a work of art. The hand-carved details are breathtaking and the quality is outstanding.',
        isVerifiedPurchase: true,
      },
    ]);
    logger.info('Reviews created');

    // Add products to customer wishlist
    customer.wishlist = [fnProducts[0]._id, rmProducts[0]._id, rmProducts[3]._id];
    await customer.save();

    logger.info('══════════════════════════════════════════');
    logger.info('✅ DATABASE SEEDED SUCCESSFULLY!');
    logger.info('══════════════════════════════════════════');
    logger.info('Admin:    admin@brandbazaar.com / admin123');
    logger.info('Customer: john@example.com / password123');
    logger.info(`Products: ${allProducts.length} total`);
    logger.info(`FreshNaps: ${fnProducts.length} products`);
    logger.info(`Royal Marwadi: ${rmProducts.length} products`);
    logger.info(`Inventory: ${inventoryItems.length} SKUs`);
    logger.info('══════════════════════════════════════════');

    process.exit(0);
  } catch (error) {
    logger.error(`Seed error: ${error.message}`);
    console.error(error);
    process.exit(1);
  }
};

seed();
