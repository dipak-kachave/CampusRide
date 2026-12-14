const User = require("../models/User");
const Bus = require("../models/Bus");

const DEFAULT_BUSES = [
  {
    origin: "Shirpur Bus Stand",
    destination: "Dhule",
    departure: "06:30 AM",
    type: "MSRTC Ordinary",
    platform: "Platform 1",
    fare: "₹70",
    frequency: "Every 20-30 mins",
    via: "Songir, Nardana, Mohadi",
    lastUpdated: "Updated Official MSRTC",
    isActive: true,
  },
  {
    origin: "Shirpur Bus Stand",
    destination: "Dhule (Non-Stop)",
    departure: "07:15 AM",
    type: "MSRTC Semi-Luxury (Asian)",
    platform: "Platform 1",
    fare: "₹85",
    frequency: "Every 45 mins",
    via: "Direct NH-52 Express",
    lastUpdated: "Updated Official MSRTC",
    isActive: true,
  },
  {
    origin: "Shirpur Bus Stand",
    destination: "Jalgaon",
    departure: "07:45 AM",
    type: "MSRTC Express",
    platform: "Platform 3",
    fare: "₹130",
    frequency: "Hourly",
    via: "Amalner, Dharangaon",
    lastUpdated: "Updated Official MSRTC",
    isActive: true,
  },
  {
    origin: "Shirpur Bus Stand",
    destination: "Nashik (CBS)",
    departure: "08:15 AM",
    type: "Shivshahi AC",
    platform: "Platform 2",
    fare: "₹340",
    frequency: "4 times daily",
    via: "Dhule, Malegaon, Chandwad",
    lastUpdated: "Updated Official MSRTC",
    isActive: true,
  },
  {
    origin: "Shirpur Bus Stand",
    destination: "Nashik",
    departure: "09:30 AM",
    type: "MSRTC Express",
    platform: "Platform 2",
    fare: "₹240",
    frequency: "Every 1.5 hours",
    via: "Dhule, Malegaon, Ojhar",
    lastUpdated: "Updated Official MSRTC",
    isActive: true,
  },
  {
    origin: "Shirpur Bus Stand",
    destination: "Shahada",
    departure: "08:30 AM",
    type: "MSRTC Ordinary",
    platform: "Platform 4",
    fare: "₹55",
    frequency: "Every 30 mins",
    via: "Sarangkheda, Purushottamnagar",
    lastUpdated: "Updated Official MSRTC",
    isActive: true,
  },
  {
    origin: "Shirpur Bus Stand",
    destination: "Nandurbar",
    departure: "09:00 AM",
    type: "MSRTC Express",
    platform: "Platform 4",
    fare: "₹105",
    frequency: "Hourly",
    via: "Dondaicha, Chimthane",
    lastUpdated: "Updated Official MSRTC",
    isActive: true,
  },
  {
    origin: "Shirpur Bus Stand",
    destination: "Pune (Shivajinagar)",
    departure: "08:00 PM",
    type: "Sleeper / Night Bus",
    platform: "Platform 2",
    fare: "₹620",
    frequency: "Daily (Night Service)",
    via: "Dhule, Malegaon, Sangamner, Narayangaon",
    lastUpdated: "Updated Official MSRTC",
    isActive: true,
  },
  {
    origin: "Shirpur Bus Stand",
    destination: "Pune (Swargate)",
    departure: "09:00 PM",
    type: "Shivshahi AC",
    platform: "Platform 2",
    fare: "₹750",
    frequency: "Daily (Night Service)",
    via: "Dhule, Nashik Phata",
    lastUpdated: "Updated Official MSRTC",
    isActive: true,
  },
  {
    origin: "Shirpur Bus Stand",
    destination: "Indore (Sarwate)",
    departure: "10:15 AM",
    type: "MSRTC Express",
    platform: "Platform 5",
    fare: "₹240",
    frequency: "4 times daily",
    via: "Sendhwa, Julwania, Dhamnod, Mhow",
    lastUpdated: "Updated Official MSRTC",
    isActive: true,
  },
  {
    origin: "Shirpur Bus Stand",
    destination: "Amalner",
    departure: "11:00 AM",
    type: "MSRTC Ordinary",
    platform: "Platform 3",
    fare: "₹60",
    frequency: "Every 45 mins",
    via: "Betawad, Shindkheda",
    lastUpdated: "Updated Official MSRTC",
    isActive: true,
  },
  {
    origin: "Shirpur Bus Stand",
    destination: "Chopda",
    departure: "10:00 AM",
    type: "MSRTC Ordinary",
    platform: "Platform 3",
    fare: "₹65",
    frequency: "Hourly",
    via: "Lasur, Adavad",
    lastUpdated: "Updated Official MSRTC",
    isActive: true,
  },
];

/**
 * Ensures essential initial records exist when deploying to a fresh MongoDB instance.
 */
async function seedDefaults() {
  try {
    const adminEmail = "dipakka974@gmail.com";
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      await User.create({
        name: "Dipak Kachave",
        email: adminEmail,
        password: process.env.ADMIN_PASSWORD || "Dipak@2007",
        phone: "9022015374",
        prn: "251107013",
        gender: "Male",
        department: "Artificial Intelligence and Machine Learning (AI & ML)",
        year: "2nd Year",
        role: "admin",
        isVerified: true,
        verificationBadge: true,
        verificationStatus: "verified",
        verificationMethod: "admin_approved",
      });
      console.log(`[Seed] Default admin account initialized (${adminEmail})`);
    }

    const busCount = await Bus.countDocuments();
    if (busCount === 0) {
      await Bus.insertMany(DEFAULT_BUSES);
      console.log(`[Seed] Inserted ${DEFAULT_BUSES.length} Shirpur MSRTC bus schedules`);
    }
  } catch (error) {
    console.error("[Seed] Error seeding defaults:", error.message);
  }
}

module.exports = seedDefaults;
