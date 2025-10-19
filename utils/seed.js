const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Category = require('../models/Category');
const Tag = require('../models/Tag');
const Blog = require('../models/Blog');
const Comment = require('../models/Comment');

// Load env vars
dotenv.config();

// Connect to DB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const seedDatabase = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Category.deleteMany();
    await Tag.deleteMany();
    await Blog.deleteMany();
    await Comment.deleteMany();

    console.log('🗑️  Database cleared');

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@blog.com',
      password: '123456',
      role: 'admin',
      bio: 'Blog platformu yöneticisi',
      isEmailVerified: true
    });

    // Create regular users
    const user1 = await User.create({
      name: 'Ahmet Yılmaz',
      email: 'ahmet@example.com',
      password: '123456',
      bio: 'Teknoloji ve yazılım tutkunu',
      isEmailVerified: true
    });

    const user2 = await User.create({
      name: 'Ayşe Demir',
      email: 'ayse@example.com',
      password: '123456',
      bio: 'Full-stack developer ve blogger',
      isEmailVerified: true
    });

    console.log('✅ Users created');

    // Create categories
    const categories = await Category.create([
      {
        name: 'Teknoloji',
        description: 'Teknoloji ve yenilikler hakkında yazılar',
        color: '#3B82F6',
        icon: '💻'
      },
      {
        name: 'Yazılım',
        description: 'Yazılım geliştirme, programlama dilleri',
        color: '#8B5CF6',
        icon: '⚡'
      },
      {
        name: 'Web Geliştirme',
        description: 'Frontend ve backend web geliştirme',
        color: '#10B981',
        icon: '🌐'
      },
      {
        name: 'Mobil',
        description: 'Mobil uygulama geliştirme',
        color: '#F59E0B',
        icon: '📱'
      },
      {
        name: 'Veritabanı',
        description: 'Veritabanı yönetimi ve tasarımı',
        color: '#EF4444',
        icon: '🗄️'
      }
    ]);

    console.log('✅ Categories created');

    // Create tags
    const tags = await Tag.create([
      { name: 'JavaScript', color: '#F7DF1E' },
      { name: 'React', color: '#61DAFB' },
      { name: 'Node.js', color: '#339933' },
      { name: 'MongoDB', color: '#47A248' },
      { name: 'Express', color: '#000000' },
      { name: 'Next.js', color: '#000000' },
      { name: 'TypeScript', color: '#3178C6' },
      { name: 'Redux', color: '#764ABC' },
      { name: 'Tailwind CSS', color: '#06B6D4' },
      { name: 'API', color: '#FF6C37' }
    ]);

    console.log('✅ Tags created');

    // Create blogs
    const blogs = await Blog.create([
      {
        title: 'Node.js ile RESTful API Geliştirme',
        content: `
          <h2>Giriş</h2>
          <p>Node.js, JavaScript runtime'ı kullanarak server-side uygulamalar geliştirmemizi sağlayan güçlü bir platformdur. Bu yazıda, Node.js ve Express.js kullanarak nasıl profesyonel bir RESTful API geliştirebileceğinizi öğreneceksiniz.</p>
          
          <h2>Neden Node.js?</h2>
          <p>Node.js'in en büyük avantajlarından biri non-blocking I/O yapısıdır. Bu sayede yüksek performanslı ve ölçeklenebilir uygulamalar geliştirebilirsiniz.</p>
          
          <h2>Express.js Nedir?</h2>
          <p>Express.js, Node.js için minimalist ve esnek bir web uygulama framework'üdür. RESTful API geliştirmek için idealdir.</p>
          
          <h2>Proje Kurulumu</h2>
          <p>İlk olarak npm ile projemizi başlatıyoruz:</p>
          <pre><code>npm init -y</code></pre>
          
          <h2>Sonuç</h2>
          <p>Bu yazıda Node.js ve Express.js ile RESTful API geliştirmenin temellerini öğrendik. Bir sonraki yazımızda MongoDB entegrasyonunu göreceğiz.</p>
        `,
        excerpt: 'Node.js ve Express.js kullanarak profesyonel RESTful API geliştirme rehberi.',
        author: admin._id,
        categories: [categories[1]._id, categories[2]._id],
        tags: [tags[2]._id, tags[4]._id, tags[9]._id],
        status: 'published',
        publishedAt: new Date(),
        views: 245,
        isFeatured: true
      },
      {
        title: 'React ile Modern Web Uygulamaları',
        content: `
          <h2>React Nedir?</h2>
          <p>React, kullanıcı arayüzleri oluşturmak için Facebook tarafından geliştirilen bir JavaScript kütüphanesidir.</p>
          
          <h2>Component Yapısı</h2>
          <p>React'in temelinde component yapısı vardır. Her component, kendi state ve props'larına sahiptir.</p>
          
          <h2>Hooks</h2>
          <p>React Hooks, functional component'lerde state ve lifecycle metodlarını kullanmamızı sağlar.</p>
          
          <h2>En Popüler Hooks</h2>
          <ul>
            <li>useState - State yönetimi</li>
            <li>useEffect - Side effect'ler</li>
            <li>useContext - Context API</li>
            <li>useReducer - Kompleks state yönetimi</li>
          </ul>
        `,
        excerpt: 'React ile modern ve performanslı web uygulamaları geliştirme.',
        author: user1._id,
        categories: [categories[2]._id],
        tags: [tags[0]._id, tags[1]._id],
        status: 'published',
        publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        views: 189,
        isFeatured: true
      },
      {
        title: 'MongoDB Veritabanı Tasarımı',
        content: `
          <h2>NoSQL ve MongoDB</h2>
          <p>MongoDB, document-based NoSQL veritabanıdır. JSON benzeri BSON formatında veri saklar.</p>
          
          <h2>Schema Tasarımı</h2>
          <p>MongoDB'de schema tasarımı ilişkisel veritabanlarından farklıdır. Embedding ve referencing yöntemleri kullanılır.</p>
          
          <h2>Mongoose ODM</h2>
          <p>Mongoose, MongoDB için object data modeling (ODM) kütüphanesidir. Schema validation ve middleware desteği sunar.</p>
          
          <h2>İndeksleme</h2>
          <p>Performans için doğru indeksleme stratejisi çok önemlidir. Compound index ve text index kullanımı.</p>
        `,
        excerpt: 'MongoDB ile etkili veritabanı tasarımı ve Mongoose kullanımı.',
        author: user2._id,
        categories: [categories[4]._id],
        tags: [tags[3]._id, tags[2]._id],
        status: 'published',
        publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        views: 156
      },
      {
        title: 'Next.js ile SEO Dostu Web Siteleri',
        content: `
          <h2>Next.js Framework</h2>
          <p>Next.js, React tabanlı bir framework'tür ve server-side rendering (SSR) desteği sunar.</p>
          
          <h2>SSR vs SSG</h2>
          <p>Server-Side Rendering ve Static Site Generation arasındaki farklar ve kullanım alanları.</p>
          
          <h2>File-based Routing</h2>
          <p>Next.js'in dosya tabanlı routing sistemi ile sayfa oluşturma çok kolaydır.</p>
          
          <h2>SEO Optimizasyonu</h2>
          <p>Meta tags, sitemap, robots.txt ve structured data kullanımı.</p>
        `,
        excerpt: 'Next.js ile SEO optimizasyonu yapılmış, hızlı web siteleri geliştirin.',
        author: user1._id,
        categories: [categories[2]._id],
        tags: [tags[1]._id, tags[5]._id],
        status: 'published',
        publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        views: 312,
        isFeatured: false
      },
      {
        title: 'TypeScript ile Tip Güvenli Kod Yazma',
        content: `
          <h2>TypeScript Nedir?</h2>
          <p>TypeScript, JavaScript'e static typing ekleyen bir superset'tir.</p>
          
          <h2>Neden TypeScript?</h2>
          <p>Kod kalitesi, geliştirici deneyimi ve refactoring kolaylığı sağlar.</p>
          
          <h2>Temel Tipler</h2>
          <p>string, number, boolean, array, tuple, enum, any, void, null, undefined</p>
          
          <h2>Interface ve Type</h2>
          <p>Object şekillerini tanımlamak için interface ve type kullanımı.</p>
        `,
        excerpt: 'TypeScript ile daha güvenli ve maintainable kod yazma rehberi.',
        author: user2._id,
        categories: [categories[1]._id],
        tags: [tags[6]._id, tags[0]._id],
        status: 'draft',
        views: 0
      }
    ]);

    console.log('✅ Blogs created');

    // Add likes to blogs
    blogs[0].likes.push({ user: user1._id });
    blogs[0].likes.push({ user: user2._id });
    await blogs[0].save();

    blogs[1].likes.push({ user: admin._id });
    await blogs[1].save();

    blogs[3].likes.push({ user: admin._id });
    blogs[3].likes.push({ user: user2._id });
    await blogs[3].save();

    console.log('✅ Blog likes added');

    // Create comments
    const comments = await Comment.create([
      {
        content: 'Çok faydalı bir yazı olmuş, teşekkürler!',
        author: user1._id,
        blog: blogs[0]._id
      },
      {
        content: 'Node.js konusunda detaylı kaynak arıyordum, harika!',
        author: user2._id,
        blog: blogs[0]._id
      },
      {
        content: 'React hooks konusunu çok güzel anlatmışsınız.',
        author: admin._id,
        blog: blogs[1]._id
      },
      {
        content: 'MongoDB schema tasarımı için çok işime yaradı.',
        author: user1._id,
        blog: blogs[2]._id
      }
    ]);

    // Add reply to first comment
    await Comment.create({
      content: 'Rica ederim, yeni yazılar da yolda!',
      author: admin._id,
      blog: blogs[0]._id,
      parentComment: comments[0]._id
    });

    console.log('✅ Comments created');

    console.log('🎉 Database seeded successfully!');
    console.log('\n📊 Summary:');
    console.log(`   - ${await User.countDocuments()} users`);
    console.log(`   - ${await Category.countDocuments()} categories`);
    console.log(`   - ${await Tag.countDocuments()} tags`);
    console.log(`   - ${await Blog.countDocuments()} blogs`);
    console.log(`   - ${await Comment.countDocuments()} comments`);
    console.log('\n👤 Test Users:');
    console.log('   Admin: admin@blog.com / 123456');
    console.log('   User1: ahmet@example.com / 123456');
    console.log('   User2: ayse@example.com / 123456');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

