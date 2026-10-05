import dotenv from 'dotenv';
import { connectDB } from './config/database.js';
import app from './app.js';
import { startMonthlyPublicBillsEmailJob } from './services/monthlyPublicBillsEmail.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

// Initialize management accounts from environment configuration.
const initializeManagementAccounts = async () => {
  try {
    const { User } = await import('./models/User.js');
    const { Member } = await import('./models/Member.js');
    
    const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
    const ORGANISER_EMAIL = process.env.ORGANISER_EMAIL;
    const ORGANISER_PASSWORD = process.env.ORGANISER_PASSWORD;

    if (!ADMIN_EMAIL || !ADMIN_PASSWORD || !ORGANISER_EMAIL || !ORGANISER_PASSWORD) {
      throw new Error('ADMIN_EMAIL, ADMIN_PASSWORD, ORGANISER_EMAIL, and ORGANISER_PASSWORD must be configured');
    }
    
    // Check if admin user exists
    let adminUser = await User.findOne({ email: ADMIN_EMAIL });
    
    if (!adminUser) {
      // Create admin user
      adminUser = await User.create({
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
        role: 'admin',
        mustChangePassword: false,
      });
      
      console.log('✅ Admin user created');
    } else {
      // Ensure admin account has correct role
      if (adminUser.role !== 'admin') {
        adminUser.role = 'admin';
        await adminUser.save();
      }
    }
    
    // Check if admin member exists
    let adminMember = await Member.findOne({ email: ADMIN_EMAIL });
    
    if (!adminMember) {
      // Create admin member profile
      adminMember = await Member.create({
        name: 'Admin',
        email: ADMIN_EMAIL,
        phone: '0000000000',
        role: 'admin',
        status: 'active',
        userId: adminUser._id,
      });
      
      console.log('✅ Admin member profile created');
    } else {
      // Ensure admin member has correct role and is linked to user
      if (adminMember.role !== 'admin') {
        adminMember.role = 'admin';
      }
      if (!adminMember.userId || adminMember.userId.toString() !== adminUser._id.toString()) {
        adminMember.userId = adminUser._id;
      }
      if (adminMember.status !== 'active') {
        adminMember.status = 'active';
      }
      await adminMember.save();
    }
    
    // Ensure user is linked to member
    if (!adminUser.memberId || adminUser.memberId.toString() !== adminMember._id.toString()) {
      adminUser.memberId = adminMember._id;
      await adminUser.save();
    }

    let organiserUser = await User.findOne({ email: ORGANISER_EMAIL.toLowerCase() });
    if (!organiserUser) {
      organiserUser = await User.create({
        email: ORGANISER_EMAIL,
        password: ORGANISER_PASSWORD,
        role: 'organiser',
        mustChangePassword: false,
      });
      console.log('Organiser account created');
    } else if (organiserUser.role !== 'organiser') {
      organiserUser.role = 'organiser';
      await organiserUser.save();
    }
    
    console.log('✅ Admin account verified and ready');
  } catch (error) {
    console.error('Error initializing management accounts:', error);
  }
};

// Connect to database and start server
const startServer = async () => {
  try {
    await connectDB();
    await initializeManagementAccounts();
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📡 API available at http://localhost:${PORT}/api`);
      startMonthlyPublicBillsEmailJob(PORT);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

