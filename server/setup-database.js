#!/usr/bin/env node

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

// Database connection
const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/microcourses', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error('Database connection error:', error);
        process.exit(1);
    }
};

// Create test users
const createTestUsers = async () => {
    try {
        // Check if users already exist
        const existingUsers = await User.find();
        if (existingUsers.length > 0) {
            console.log('Test users already exist. Skipping creation.');
            return;
        }

        // Create test admin user
        const adminPassword = await bcrypt.hash('admin123', 12);
        const adminUser = new User({
            name: 'Admin User',
            email: 'admin@microcourses.com',
            password: adminPassword,
            role: 'admin'
        });
        await adminUser.save();
        console.log('✅ Admin user created: admin@microcourses.com / admin123');

        // Create test student user
        const studentPassword = await bcrypt.hash('student123', 12);
        const studentUser = new User({
            name: 'akasharya',
            email: 'akasharya@example.com',
            password: studentPassword,
            role: 'student'
        });
        await studentUser.save();
        console.log('✅ Student user created: akasharya@example.com / student123');

        // Create additional test users
        const testStudentPassword = await bcrypt.hash('test123', 12);
        const testStudent = new User({
            name: 'Test Student',
            email: 'student@microcourses.com',
            password: testStudentPassword,
            role: 'student'
        });
        await testStudent.save();
        console.log('✅ Test student created: student@microcourses.com / test123');

        console.log('\n🎉 Test users created successfully!');
        console.log('\n📋 Test Credentials:');
        console.log('Admin: admin@microcourses.com / admin123');
        console.log('Student: akasharya@example.com / student123');
        console.log('Student: student@microcourses.com / test123');

    } catch (error) {
        console.error('Error creating test users:', error);
    }
};

// Main setup function
const setup = async () => {
    console.log('🚀 Setting up MicroCourses database...\n');
    
    await connectDB();
    await createTestUsers();
    
    console.log('\n✅ Setup complete! You can now start the server.');
    process.exit(0);
};

// Run setup
setup();
