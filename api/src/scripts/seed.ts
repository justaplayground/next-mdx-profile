import { ContentType } from '@prisma/client';

import { prisma } from '@/utils/prisma';

async function main() {
  console.log('🌱 Seeding database...');

  // Create some sample content
  const sampleContent = [
    {
      slug: 'sample-page',
      title: 'Sample Page',
      type: ContentType.PAGE,
    },
    {
      slug: 'sample-post',
      title: 'Sample Blog Post',
      type: ContentType.POST,
    },
    {
      slug: 'sample-project',
      title: 'Sample Project',
      type: ContentType.PROJECT,
    },
  ];

  for (const content of sampleContent) {
    await prisma.contentMeta.upsert({
      where: { slug: content.slug },
      update: {},
      create: content,
    });
  }

  console.log('✅ Database seeded successfully!');
  console.log('📊 Sample content created:');
  sampleContent.forEach((content) => {
    console.log(`  - ${content.slug} (${content.type})`);
  });
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
