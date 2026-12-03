import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Clear existing data (in order of dependencies)
  await prisma.orderItemLaptopUnit.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.address.deleteMany();
  await prisma.laptopUnit.deleteMany();
  await prisma.priceHistory.deleteMany();
  await prisma.inventoryLog.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();
  await prisma.warrantyPolicy.deleteMany();
  await prisma.inspectionChecklist.deleteMany();

  console.log('🧹 Cleared existing data');

  // Create default warranty policy
  const warrantyPolicy = await prisma.warrantyPolicy.create({
    data: {
      version: '1.0',
      title: 'Karobaar Standard 2-Year Warranty',
      content: `
# Karobaar 2-Year Warranty Policy (Version 1.0)

## Coverage
Every laptop purchased from Karobaar comes with a comprehensive 2-year warranty covering:
- Hardware defects in materials and workmanship
- Processor, memory, storage, and motherboard failures
- Display defects (dead pixels, backlight issues, color accuracy)
- Battery degradation below 80% health within 2 years
- Port and connectivity failures (USB, HDMI, Thunderbolt, etc.)

## What's Not Covered
- Physical damage (drops, spills, cracks)
- Liquid damage
- Unauthorized repairs or modifications
- Cosmetic wear (scratches, dents) not affecting function
- Software issues, OS reinstallation, driver problems
- Consumables (charger cables, external accessories)

## Claim Process
1. Contact support@karobaar.pk with order number and issue description
2. Our technicians will diagnose within 2 hours (business hours)
3. Approved claims: Free repair or replacement at our Karachi bench
4. Turnaround: 3-5 business days for repairs, 1-2 days for replacements

## Important Notes
- Warranty is non-transferable and tied to original purchaser
- Keep your original invoice/order confirmation
- Warranty void if device is opened by unauthorized personnel
- Battery health measured using manufacturer diagnostic tools

Effective: 2024-01-01
      `,
      isActive: true,
      effectiveFrom: new Date('2024-01-01'),
    },
  });

  console.log('📋 Created warranty policy:', warrantyPolicy.version);

  // Create default 40-point inspection checklist
  const checklist = await prisma.inspectionChecklist.create({
    data: {
      version: '1.0',
      name: 'Standard 40-Point Laptop Inspection',
      isActive: true,
      items: [
        // Physical Inspection (10 points)
        { id: 1, category: 'Physical', item: 'Chassis integrity - no cracks, dents, or structural damage' },
        { id: 2, category: 'Physical', item: 'Hinge operation - smooth, no stiffness or looseness' },
        { id: 3, category: 'Physical', item: 'Keyboard - all keys functional, no missing caps, backlight works' },
        { id: 4, category: 'Physical', item: 'Trackpad - smooth tracking, click works, no physical damage' },
        { id: 5, category: 'Physical', item: 'Ports - all USB, HDMI, Thunderbolt, audio jack functional' },
        { id: 6, category: 'Physical', item: 'Webcam - image quality, microphone test' },
        { id: 7, category: 'Physical', item: 'Speakers - stereo sound, no distortion at max volume' },
        { id: 8, category: 'Physical', item: 'Screen - no dead pixels, pressure marks, or backlight bleed' },
        { id: 9, category: 'Physical', item: 'Cosmetic grading - documented per Karobaar standards' },
        { id: 10, category: 'Physical', item: 'Weight and dimensions match manufacturer specs' },

        // Power & Battery (8 points)
        { id: 11, category: 'Power', item: 'AC adapter - original or certified, correct wattage' },
        { id: 12, category: 'Power', item: 'Charging port - secure connection, charges at expected rate' },
        { id: 13, category: 'Power', item: 'Battery health - ≥90% design capacity (new), ≥80% (refurbished)' },
        { id: 14, category: 'Power', item: 'Battery charge cycles recorded and within acceptable range' },
        { id: 15, category: 'Power', item: 'Battery holds charge - 30-min stress test without AC' },
        { id: 16, category: 'Power', item: 'Power management - sleep/wake, hibernate, fast startup work' },
        { id: 17, category: 'Power', item: 'No swelling or physical battery deformation' },
        { id: 18, category: 'Power', item: 'USB-C Power Delivery negotiation tested (if applicable)' },

        // Performance (8 points)
        { id: 19, category: 'Performance', item: 'CPU - all cores detected, correct model and clock speeds' },
        { id: 20, category: 'Performance', item: 'RAM - correct capacity, speed, and channel configuration' },
        { id: 21, category: 'Performance', item: 'Storage - detected, correct capacity, SMART health ≥95%' },
        { id: 22, category: 'Performance', item: 'GPU - detected, correct VRAM, driver installation verified' },
        { id: 23, category: 'Performance', item: 'Thermal - idle and load temps within spec, fan curve functional' },
        { id: 24, category: 'Performance', item: 'Throttling test - sustained load maintains base clocks' },
        { id: 25, category: 'Performance', item: 'Benchmark - Cinebench/Geekbench scores within 5% of reference' },
        { id: 26, category: 'Performance', item: 'Memory test - MemTest86 passes (refurbished units)' },

        // Display (6 points)
        { id: 27, category: 'Display', item: 'Resolution and refresh rate match specs' },
        { id: 28, category: 'Display', item: 'Color accuracy - sRGB/DCI-P3 coverage verified' },
        { id: 29, category: 'Display', item: 'Brightness - minimum 300 nits (typical), 500+ for premium' },
        { id: 30, category: 'Display', item: 'Contrast ratio and black levels acceptable' },
        { id: 31, category: 'Display', item: 'Viewing angles - no color shift or inversion' },
        { id: 32, category: 'Display', item: 'Touchscreen (if applicable) - 10-point touch, palm rejection' },

        // Connectivity (5 points)
        { id: 33, category: 'Connectivity', item: 'Wi-Fi - connects to 2.4/5/6 GHz, throughput test' },
        { id: 34, category: 'Connectivity', item: 'Bluetooth - pairs with peripherals, stable connection' },
        { id: 35, category: 'Connectivity', item: 'Ethernet (if present) - link speed, throughput' },
        { id: 36, category: 'Connectivity', item: 'AirDrop/Nearby Share equivalent functional' },
        { id: 37, category: 'Connectivity', item: 'External display output - 4K@60Hz minimum verified' },

        // Software & Security (8 points)
        { id: 38, category: 'Software', item: 'OS - clean install, latest updates, no bloatware' },
        { id: 39, category: 'Software', item: 'Drivers - all manufacturer drivers installed and current' },
        { id: 40, category: 'Software', item: 'BIOS/UEFI - latest stable version, secure boot configured' },
        { id: 41, category: 'Software', item: 'Encryption - BitLocker/FileVault available, TPM 2.0 active' },
        { id: 42, category: 'Software', item: 'Firmware - SSD, Thunderbolt, dock firmware updated' },
        { id: 43, category: 'Software', item: 'Recovery - recovery partition intact, USB recovery media tested' },
        { id: 44, category: 'Software', item: 'Privacy - camera/mic hardware switches functional' },
        { id: 45, category: 'Software', item: 'Inventory - serial numbers, asset tags, specs recorded in system' },
      ],
    },
  });

  console.log('📋 Created inspection checklist:', checklist.version);

  // Create products from static data
  const products = [
    {
      name: 'ThinkPad X1 Carbon Gen 11',
      slug: 'thinkpad-x1-carbon-gen-11',
      category: 'Ultrabook',
      price: 18500000, // 185,000 PKR * 100
      currency: 'PKR',
      description: 'Intel Core i7-1365U • 16GB LPDDR5 • 512GB NVMe SSD • 14" FHD+ Anti-Glare IPS • 40-Point Benchmarked.',
      images: ['/img/ThinkPad X1 Carbon Gen 11.avif'],
      specs: {
        processor: 'Intel Core i7-1365U',
        memory: '16GB LPDDR5',
        storage: '512GB NVMe SSD',
        display: '14" FHD+ Anti-Glare IPS',
        graphics: 'Intel Iris Xe',
        weight: '1.12 kg',
        battery: '57Wh',
        os: 'Windows 11 Pro',
      },
      stock: 5,
    },
    {
      name: 'Dell XPS 15 9530',
      slug: 'dell-xps-15-9530',
      category: 'Creator',
      price: 29500000,
      currency: 'PKR',
      description: 'Intel Core i7-13700H • 32GB DDR5 • 1TB NVMe • RTX 4050 6GB • 15.6" 100% sRGB InfinityEdge Display.',
      images: ['/img/Dell XPS 15 9530.avif'],
      specs: {
        processor: 'Intel Core i7-13700H',
        memory: '32GB DDR5',
        storage: '1TB NVMe SSD',
        display: '15.6" 3.5K OLED 100% sRGB',
        graphics: 'NVIDIA RTX 4050 6GB',
        weight: '1.86 kg',
        battery: '86Wh',
        os: 'Windows 11 Pro',
      },
      stock: 3,
    },
    {
      name: 'HP EliteBook 840 G10',
      slug: 'hp-elitebook-840-g10',
      category: 'Business',
      price: 14800000,
      currency: 'PKR',
      description: 'Intel Core i5-1345U • 16GB DDR5 • 512GB NVMe SSD • All-Aluminum Chassis • 2-Year Karobaar Warranty.',
      images: ['/img/HP EliteBook 840 G10.jpg'],
      specs: {
        processor: 'Intel Core i5-1345U',
        memory: '16GB DDR5',
        storage: '512GB NVMe SSD',
        display: '14" FHD IPS 400 nits',
        graphics: 'Intel Iris Xe',
        weight: '1.36 kg',
        battery: '51Wh',
        os: 'Windows 11 Pro',
      },
      stock: 7,
    },
    {
      name: 'MacBook Pro 14" M2 Pro',
      slug: 'macbook-pro-14-m2-pro',
      category: 'Creator',
      price: 34000000,
      currency: 'PKR',
      description: 'Apple M2 Pro (10-Core CPU / 16-Core GPU) • 16GB Unified Memory • 512GB SSD • Liquid Retina XDR.',
      images: ['/img/MacBook Pro.jpg'],
      specs: {
        processor: 'Apple M2 Pro 10-core CPU / 16-core GPU',
        memory: '16GB Unified Memory',
        storage: '512GB SSD',
        display: '14.2" Liquid Retina XDR 120Hz',
        graphics: '16-core GPU',
        weight: '1.6 kg',
        battery: '70Wh',
        os: 'macOS Sonoma',
      },
      stock: 2,
    },
    {
      name: 'Lenovo Legion Slim 5',
      slug: 'lenovo-legion-slim-5',
      category: 'Workstation',
      price: 26500000,
      currency: 'PKR',
      description: 'AMD Ryzen 7 7840HS • 16GB DDR5 • 1TB NVMe • RTX 4060 8GB • 16" 165Hz WQXGA Thermal-Tested.',
      images: ['/img/Lenovo Legion Slim 5.avif'],
      specs: {
        processor: 'AMD Ryzen 7 7840HS',
        memory: '16GB DDR5',
        storage: '1TB NVMe SSD',
        display: '16" WQXGA 165Hz IPS',
        graphics: 'NVIDIA RTX 4060 8GB',
        weight: '2.2 kg',
        battery: '80Wh',
        os: 'Windows 11 Home',
      },
      stock: 4,
    },
    {
      name: 'Dell Latitude 7440',
      slug: 'dell-latitude-7440',
      category: 'Ultrabook',
      price: 13500000,
      currency: 'PKR',
      description: 'Intel Core i5-1335U • 16GB LPDDR5 • 512GB NVMe • Lightweight Magnesium Body • Verified 94%+ Battery Health.',
      images: ['/img/Dell Latitude 7440.avif'],
      specs: {
        processor: 'Intel Core i5-1335U',
        memory: '16GB LPDDR5',
        storage: '512GB NVMe SSD',
        display: '14" FHD IPS',
        graphics: 'Intel Iris Xe',
        weight: '1.05 kg',
        battery: '54Wh',
        os: 'Windows 11 Pro',
      },
      stock: 6,
    },
  ];

  for (const product of products) {
    await prisma.product.create({ data: product });
  }

  console.log(`💻 Created ${products.length} products`);

  // Create laptop units (serial tracking) for each product
  for (const product of products) {
    const createdProduct = await prisma.product.findUnique({ where: { slug: product.slug } });
    if (createdProduct) {
      for (let i = 1; i <= product.stock; i++) {
        await prisma.laptopUnit.create({
          data: {
            productId: createdProduct.id,
            serialNumber: `${product.slug.toUpperCase().replace(/-/g, '')}-${String(i).padStart(4, '0')}`,
            condition: 'refurbished',
            status: 'available',
            inspectedAt: new Date(),
            checklistVersion: '1.0',
            notes: 'Passed 40-point inspection',
          },
        });
      }
    }
  }

  console.log('🔢 Created laptop units with serial numbers');

  // Create admin user (password: admin123 - will be hashed in real implementation)
  await prisma.user.create({
    data: {
      email: 'admin@karobaar.pk',
      name: 'Admin User',
      role: 'ADMIN',
      emailVerified: new Date(),
    },
  });

  console.log('👤 Created admin user');

  console.log('✅ Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });