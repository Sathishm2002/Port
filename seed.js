require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Project = require('./models/Project');
const User = require('./models/User');

const sampleProjects = [
  {
    title: 'MERN E-Commerce Platform',
    desc: 'Full-featured online store with JWT authentication, Stripe checkout, cart state, and an admin inventory dashboard.',
    tags: ['Next.js', 'Node.js', 'Express', 'MongoDB', 'Stripe'],
    cat: 'Full-Stack',
    colorBg: '#0f172a',
    link: 'https://example.com/ecommerce',
    githubUrl: 'https://github.com/example/mern-ecommerce',
    year: '2026',
    featured: true,
    order: 1,
  },
  {
    title: 'Real-Time Team Task Board',
    desc: 'Collaborative Kanban workspace with drag-and-drop columns, role-based access, and instant activity updates.',
    tags: ['React', 'Express', 'MongoDB', 'Socket.io', 'Tailwind CSS'],
    cat: 'Full-Stack',
    colorBg: '#1e1b4b',
    link: 'https://example.com/task-board',
    githubUrl: 'https://github.com/example/task-board',
    year: '2025',
    featured: true,
    order: 2,
  },
  {
    title: 'Developer Analytics Dashboard',
    desc: 'Responsive Next.js 14 dashboard visualizing GitHub activity, deployment metrics, and performance charts.',
    tags: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Recharts'],
    cat: 'Frontend',
    colorBg: '#064e3b',
    link: 'https://example.com/dev-analytics',
    githubUrl: 'https://github.com/example/dev-analytics',
    year: '2025',
    featured: false,
    order: 3,
  },
  {
    title: 'Accessible UI Component Kit',
    desc: 'Reusable React + Tailwind component primitives including modals, command palettes, and form controls.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'ARIA'],
    cat: 'Component',
    colorBg: '#3b0764',
    link: 'https://example.com/ui-kit',
    githubUrl: 'https://github.com/example/ui-kit',
    year: '2025',
    featured: false,
    order: 4,
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    await Project.deleteMany({});
    const createdProjects = await Project.insertMany(sampleProjects);
    console.log(`Seeded ${createdProjects.length} projects.`);

    const adminEmail = process.env.ADMIN_EMAIL || 'sathishronaldo2345@gmail.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'sansat';

    const existingAdmin = await User.findOne({ email: adminEmail.toLowerCase() });
    if (!existingAdmin) {
      await User.create({
        email: adminEmail,
        password: adminPassword,
        role: 'admin',
      });
      console.log(`Created admin user: ${adminEmail}`);
    } else {
      console.log(`Admin user already exists: ${adminEmail}`);
    }

    await mongoose.connection.close();
    console.log('Database seeding completed.');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedDatabase();

