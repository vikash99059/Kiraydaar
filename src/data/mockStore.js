// =============================================================================
// Kiraydaar Frontend-Only Mock Data Store (localStorage persisted)
// Zero backend required — all demo data is fictional & labeled DEMO.
// =============================================================================

const STORAGE_KEY = 'kiryedar_frontend_store_v2';

export const AURANGABAD_LOCALITIES = [
  'Aurangabad Town',
  'Gandhi Maidan',
  'Ram Nagar',
  'Anugrah Nagar',
  'Nawadih',
  'Jasoia',
  'Old GT Road Area',
  'Daudnagar',
  'Rafiganj',
  'Barun',
  'Nabinagar',
  'Deo',
  'Obra',
];

const LOCALITY_COORDS = {
  'Gandhi Maidan': [24.7512, 84.3728],
  'Ram Nagar': [24.758, 84.3802],
  'Anugrah Nagar': [24.749, 84.3675],
  'Nawadih': [24.7448, 84.384],
  'Jasoia': [24.7395, 84.361],
  'Old GT Road Area': [24.7568, 84.3765],
  'Daudnagar': [25.0398, 84.3988],
  'Rafiganj': [24.819, 84.6422],
  'Barun': [24.8595, 84.2286],
  'Nabinagar': [24.611, 84.1277],
  'Deo': [24.6562, 84.4285],
  'Obra': [24.8886, 84.3755],
  'Aurangabad Town': [24.7536, 84.3742],
};

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371.0;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function daysAgoIso(days) {
  return new Date(Date.now() - days * 86400000).toISOString();
}

function hoursAgoIso(hours) {
  return new Date(Date.now() - hours * 3600000).toISOString();
}

function buildSeedState() {
  const owners = [
    { id: 1, fullName: 'Rajesh Kumar (DEMO)', email: 'demo.owner1@kiryedar.example', mobile: '9000000001', whatsappNumber: '9000000001', password: 'Owner@123', role: 'OWNER', city: 'Aurangabad', address: 'Gandhi Maidan, Aurangabad', approvalStatus: 'Approved', accountStatus: 'Active', idProofNote: 'Aadhaar Verified (DEMO)', isDemo: true, createdAt: daysAgoIso(120) },
    { id: 2, fullName: 'Suresh Prasad (DEMO)', email: 'demo.owner2@kiryedar.example', mobile: '9000000002', whatsappNumber: '9000000002', password: 'Owner@123', role: 'OWNER', city: 'Aurangabad', address: 'Ram Nagar, Aurangabad', approvalStatus: 'Approved', accountStatus: 'Active', idProofNote: 'Aadhaar Verified (DEMO)', isDemo: true, createdAt: daysAgoIso(110) },
    { id: 3, fullName: 'Anita Devi (DEMO)', email: 'demo.owner3@kiryedar.example', mobile: '9000000003', whatsappNumber: '9000000003', password: 'Owner@123', role: 'OWNER', city: 'Aurangabad', address: 'Anugrah Nagar, Aurangabad', approvalStatus: 'Approved', accountStatus: 'Active', idProofNote: 'Electricity Bill Verified (DEMO)', isDemo: true, createdAt: daysAgoIso(100) },
    { id: 4, fullName: 'Manoj Verma (DEMO)', email: 'demo.owner4@kiryedar.example', mobile: '9000000004', whatsappNumber: '9000000004', password: 'Owner@123', role: 'OWNER', city: 'Aurangabad', address: 'Aurangabad Town, Aurangabad', approvalStatus: 'Approved', accountStatus: 'Active', idProofNote: 'Aadhaar Verified (DEMO)', isDemo: true, createdAt: daysAgoIso(95) },
    { id: 5, fullName: 'Sunita Singh (DEMO)', email: 'demo.owner5@kiryedar.example', mobile: '9000000005', whatsappNumber: '9000000005', password: 'Owner@123', role: 'OWNER', city: 'Aurangabad', address: 'Old GT Road Area, Aurangabad', approvalStatus: 'Approved', accountStatus: 'Active', idProofNote: 'Aadhaar Verified (DEMO)', isDemo: true, createdAt: daysAgoIso(90) },
    { id: 6, fullName: 'Dinesh Yadav (DEMO)', email: 'demo.owner6@kiryedar.example', mobile: '9000000006', whatsappNumber: '9000000006', password: 'Owner@123', role: 'OWNER', city: 'Aurangabad', address: 'Nawadih, Aurangabad', approvalStatus: 'Approved', accountStatus: 'Active', idProofNote: 'Verified (DEMO)', isDemo: true, createdAt: daysAgoIso(85) },
    { id: 7, fullName: 'Rameshwar Jha (DEMO)', email: 'demo.owner7@kiryedar.example', mobile: '9000000007', whatsappNumber: '9000000007', password: 'Owner@123', role: 'OWNER', city: 'Aurangabad', address: 'Daudnagar, Aurangabad', approvalStatus: 'Approved', accountStatus: 'Active', idProofNote: 'Verified (DEMO)', isDemo: true, createdAt: daysAgoIso(80) },
    { id: 8, fullName: 'Kavita Kumari (DEMO)', email: 'demo.owner8@kiryedar.example', mobile: '9000000008', whatsappNumber: '9000000008', password: 'Owner@123', role: 'OWNER', city: 'Aurangabad', address: 'Rafiganj, Aurangabad', approvalStatus: 'Approved', accountStatus: 'Active', idProofNote: 'Verified (DEMO)', isDemo: true, createdAt: daysAgoIso(75) },
    { id: 9, fullName: 'Ajay Sharma (DEMO)', email: 'demo.owner9@kiryedar.example', mobile: '9000000009', whatsappNumber: '9000000009', password: 'Owner@123', role: 'OWNER', city: 'Aurangabad', address: 'Barun, Aurangabad', approvalStatus: 'Approved', accountStatus: 'Active', idProofNote: 'Verified (DEMO)', isDemo: true, createdAt: daysAgoIso(70) },
    { id: 10, fullName: 'Prakash Mehta (DEMO)', email: 'demo.owner10@kiryedar.example', mobile: '9000000010', whatsappNumber: '9000000010', password: 'Owner@123', role: 'OWNER', city: 'Aurangabad', address: 'Nabinagar & Deo, Aurangabad', approvalStatus: 'Approved', accountStatus: 'Active', idProofNote: 'Verified (DEMO)', isDemo: true, createdAt: daysAgoIso(65) },
    // Pending & Rejected demo owner registration requests for Super Admin review
    { id: 11, fullName: 'Vikram Singh (DEMO)', email: 'vikram.owner@kiryedar.example', mobile: '9000000011', whatsappNumber: '9000000011', password: 'Owner@123', role: 'OWNER', city: 'Aurangabad', address: 'Near Sinha College, Aurangabad Town', approvalStatus: 'Pending', accountStatus: 'Active', idProofNote: 'New registration — awaiting review', isDemo: true, createdAt: hoursAgoIso(4) },
    { id: 12, fullName: 'Meena Devi (DEMO)', email: 'meena.owner@kiryedar.example', mobile: '9000000012', whatsappNumber: '9000000012', password: 'Owner@123', role: 'OWNER', city: 'Aurangabad', address: 'Road No. 4, Anugrah Nagar', approvalStatus: 'Pending', accountStatus: 'Active', idProofNote: 'New registration — awaiting review', isDemo: true, createdAt: hoursAgoIso(11) },
    { id: 13, fullName: 'Santosh Kumar (DEMO)', email: 'santosh.owner@kiryedar.example', mobile: '9000000013', whatsappNumber: '9000000013', password: 'Owner@123', role: 'OWNER', city: 'Aurangabad', address: 'Jasoia More, Aurangabad', approvalStatus: 'Pending', accountStatus: 'Active', idProofNote: 'New registration — awaiting review', isDemo: true, createdAt: daysAgoIso(1) },
    { id: 14, fullName: 'Arvind Tiwari (DEMO)', email: 'arvind.owner@kiryedar.example', mobile: '9000000014', whatsappNumber: '9000000014', password: 'Owner@123', role: 'OWNER', city: 'Aurangabad', address: 'Obra Market, Aurangabad', approvalStatus: 'Rejected', accountStatus: 'Inactive', idProofNote: 'Incomplete address details', isDemo: true, createdAt: daysAgoIso(4) },
  ];

  const ownerReviews = [
    { id: 1, ownerId: 1, ownerName: 'Rajesh Kumar (DEMO)', rating: 5, tag: 'Verified & Cooperative', comment: 'Responsive owner, clear rules, accurate contact details provided during verification.', status: 'Approved', createdAt: daysAgoIso(10) },
    { id: 2, ownerId: 2, ownerName: 'Suresh Prasad (DEMO)', rating: 4, tag: 'Good Conduct', comment: 'Smooth onboarding and quick phone confirmation from Ram Nagar property.', status: 'Approved', createdAt: daysAgoIso(8) },
    { id: 3, ownerId: 3, ownerName: 'Anita Devi (DEMO)', rating: 5, tag: 'Trusted Host', comment: 'Strong safety record and polite communication with local coordinator.', status: 'Approved', createdAt: daysAgoIso(6) },
    { id: 4, ownerId: 5, ownerName: 'Sunita Singh (DEMO)', rating: 3, tag: 'Needs Follow-up', comment: 'Asked to keep WhatsApp number updated and respond faster to verification calls.', status: 'Flagged', createdAt: daysAgoIso(3) },
  ];

  const rawRooms = [
    [1, 'Affordable Single Room near Gandhi Maidan', 'Bright single room ideal for college and coaching students. Walking distance to Gandhi Maidan, local library, and bus stand. Peaceful family building with regular water and electricity supply.', 'Single Room', 'Students', 'Near Gandhi Maidan East Gate, Ward 12', 'Gandhi Maidan', '824101', 24.7514, 84.3728, 2500, 'Month', 2500, 1, 'Semi-Furnished', true, false, false, true, true, 'Available', ['/images/cat-single.jpg', '/images/room-bath.jpg', '/images/room-var-1.jpg'], 1.8],
    [2, 'Double Sharing Room in Ram Nagar', 'Clean two-bed sharing room near coaching institutes in Ram Nagar. Comes with two wooden cots, ceiling fan, study desk space, and RO drinking water.', 'Double Sharing', 'Boys', 'Lane 3, Ram Nagar Colony', 'Ram Nagar', '824101', 24.7582, 84.3802, 1500, 'Person / Month', 1500, 2, 'Semi-Furnished', false, true, false, true, true, 'Available', ['/images/cat-double.jpg', '/images/room-var-1.jpg', '/images/room-bath.jpg'], 2.3],
    [3, 'Furnished Room in Anugrah Nagar', 'Ready-to-move furnished room with wooden bed, wardrobe, study table, chair, and Wi-Fi connection. Quiet lane suitable for exam preparation.', 'Furnished Room', 'Students', 'Road No. 2, Anugrah Nagar', 'Anugrah Nagar', '824101', 24.7492, 84.3675, 3500, 'Month', 3500, 1, 'Furnished', true, true, false, true, true, 'Available', ['/images/cat-furnished.jpg', '/images/cat-student.jpg', '/images/room-bath.jpg'], 3.1],
    [7, 'Student Room Near College Road Daudnagar', 'Well-ventilated budget student room near Daudnagar college road market. Easy access to autos, stationery shops, and mess facilities.', 'Student Room', 'Students', 'College Road, Near Chowk, Daudnagar', 'Daudnagar', '824113', 25.0398, 84.3988, 2000, 'Month', 2000, 1, 'Semi-Furnished', true, false, true, false, true, 'Available', ['/images/cat-student.jpg', '/images/room-var-1.jpg', '/images/room-bath.jpg'], 4.2],
    [4, 'Double Sharing Room in Aurangabad Town', 'Spacious double-sharing room right in the heart of Aurangabad Town near Ramesh Chowk. Suitable for two friends studying at Sinha College.', 'Double Sharing', 'Students', 'Behind Ramesh Chowk, Aurangabad Town', 'Aurangabad Town', '824101', 24.7539, 84.3746, 1800, 'Person / Month', 1800, 2, 'Semi-Furnished', true, true, false, true, true, 'Available', ['/images/cat-double.jpg', '/images/cat-student.jpg'], 1.2],
    [5, 'Room with Attached Bathroom near Old GT Road', 'Clean private room with attached western bathroom near Old GT Road Area. Good natural light and easy connectivity to main town.', 'Single Room', 'Anyone', 'Near Old GT Road Bus Stop', 'Old GT Road Area', '824101', 24.7568, 84.3765, 2800, 'Month', 2800, 1, 'Semi-Furnished', true, false, false, true, true, 'Available', ['/images/room-var-1.jpg', '/images/room-bath.jpg'], 1.6],
    [6, 'Budget Student Room in Nawadih', 'Super affordable room in a peaceful Nawadih residential lane. Ideal for students looking for low monthly expenses.', 'Student Room', 'Boys', 'Near Primary School, Nawadih', 'Nawadih', '824101', 24.7448, 84.384, 1600, 'Month', 1500, 1, 'Unfurnished', false, false, false, true, true, 'Available', ['/images/cat-student.jpg', '/images/cat-unfurnished.jpg'], 2.1],
    [8, 'Single Room near Rafiganj Market', 'Safe single room located 200m from Rafiganj market and railway station approach road. Ideal for students and working trainees.', 'Single Room', 'Students', 'Station Road, Rafiganj', 'Rafiganj', '824125', 24.819, 84.6422, 1900, 'Month', 1900, 1, 'Semi-Furnished', true, false, false, false, true, 'Available', ['/images/cat-single.jpg', '/images/room-bath.jpg'], 3.8],
    [1, 'Girls Study Room near Gandhi Maidan', 'Secure first-floor student room strictly for female students near Gandhi Maidan. Family stays on ground floor with gated entrance.', 'Student Room', 'Girls', 'West Lane, Gandhi Maidan', 'Gandhi Maidan', '824101', 24.7521, 84.3712, 2600, 'Month', 2600, 1, 'Furnished', true, true, true, false, true, 'Available', ['/images/cat-student.jpg', '/images/cat-furnished.jpg', '/images/room-bath.jpg'], 1.4],
    [2, 'Unfurnished Single Room in Ram Nagar', 'Freshly painted empty room with ceiling fan and ample daylight. Perfect for students bringing their own cot and study table.', 'Unfurnished Room', 'Anyone', 'Near Hanuman Mandir, Ram Nagar', 'Ram Nagar', '824101', 24.759, 84.3788, 1700, 'Month', 1700, 1, 'Unfurnished', false, false, false, true, true, 'Available', ['/images/cat-unfurnished.jpg', '/images/room-bath.jpg'], 2.5],
    [3, 'PG / Hostel Room with Meals in Anugrah Nagar', 'Clean student PG accommodation offering home-style breakfast and dinner. High-speed Wi-Fi and inverter backup available.', 'PG / Hostel', 'Boys', 'Near Coaching Hub, Anugrah Nagar', 'Anugrah Nagar', '824101', 24.7484, 84.369, 4200, 'Person / Month', 2000, 2, 'Furnished', true, true, true, true, true, 'Available', ['/images/cat-pg.jpg', '/images/cat-double.jpg', '/images/room-bath.jpg'], 2.9],
    [4, 'Spacious Family Room in Aurangabad Town', 'Large airy double-bed room suitable for a small family or working couple. Separate bathroom and peaceful neighborhood.', 'Family Room', 'Family', 'Shastri Nagar Lane, Aurangabad Town', 'Aurangabad Town', '824101', 24.7549, 84.3731, 4800, 'Month', 5000, 2, 'Semi-Furnished', true, false, false, true, false, 'Available', ['/images/cat-family.jpg', '/images/room-bath.jpg'], 1.1],
    [5, 'Cozy Furnished Room near Old GT Road', 'Well-maintained furnished room with wooden almirah, study table, bed with mattress, and attached bath.', 'Furnished Room', 'Students', 'Near Bank Colony, Old GT Road Area', 'Old GT Road Area', '824101', 24.7574, 84.3752, 3800, 'Month', 3500, 1, 'Furnished', true, true, false, true, true, 'Occupied', ['/images/cat-furnished.jpg', '/images/room-bath.jpg'], 1.9],
    [6, 'Clean Unfurnished Room in Jasoia', 'Freshly whitewashed room near Jasoia More. Good ventilation, tiled flooring, and bike parking space.', 'Unfurnished Room', 'Anyone', 'Near Jasoia More, GT Road Side', 'Jasoia', '824101', 24.7395, 84.361, 1800, 'Month', 1800, 1, 'Unfurnished', false, false, false, true, true, 'Available', ['/images/cat-unfurnished.jpg', '/images/room-var-1.jpg'], 3.5],
    [7, 'Double Sharing Student Room in Daudnagar', 'Economical shared room for two students near Daudnagar bazaar. Clean common washroom and 24-hour borewell water.', 'Double Sharing', 'Boys', 'Patna Road Side, Daudnagar', 'Daudnagar', '824113', 25.0412, 84.4005, 1200, 'Person / Month', 1200, 2, 'Semi-Furnished', false, false, false, true, true, 'Available', ['/images/cat-double.jpg', '/images/cat-unfurnished.jpg'], 4.7],
    [8, 'Furnished PG Room for Girls in Rafiganj', 'Safe gated hostel-style room for female students with home food option and study desk lighting.', 'PG / Hostel', 'Girls', 'Near Girls High School, Rafiganj', 'Rafiganj', '824125', 24.8205, 84.6401, 3600, 'Person / Month', 2000, 2, 'Furnished', true, true, true, false, true, 'Available', ['/images/cat-pg.jpg', '/images/cat-student.jpg'], 4.0],
    [9, 'Single Room near Barun Chowk', 'Neat ground-floor single room near Barun highway chowk. Easy commute toward Aurangabad town and Dehri.', 'Single Room', 'Anyone', 'Near Barun Chowk, Main Road', 'Barun', '824112', 24.8595, 84.2286, 2100, 'Month', 2100, 1, 'Semi-Furnished', true, false, false, true, true, 'Available', ['/images/room-var-1.jpg', '/images/room-bath.jpg'], 5.2],
    [10, 'Quiet Student Room in Nabinagar', 'Calm study-friendly room near Nabinagar college area. Ideal for ITI and degree students.', 'Student Room', 'Students', 'Near Nabinagar Bus Stand', 'Nabinagar', '824301', 24.611, 84.1277, 1750, 'Month', 1750, 1, 'Semi-Furnished', false, false, false, true, true, 'Available', ['/images/cat-student.jpg', '/images/cat-single.jpg'], 6.1],
    [10, 'Family Room near Deo Road', 'Spacious family bedroom with attached bathroom and open terrace access near Deo temple road.', 'Family Room', 'Family', 'Deo Main Road, Near Temple Approach', 'Deo', '824202', 24.6562, 84.4285, 3400, 'Month', 3400, 2, 'Semi-Furnished', true, false, false, true, false, 'Available', ['/images/cat-family.jpg', '/images/room-bath.jpg'], 5.8],
    [9, 'Budget Single Room in Obra', 'Affordable single accommodation close to Obra market and local coaching classes.', 'Single Room', 'Students', 'Market Lane, Obra', 'Obra', '824124', 24.8886, 84.3755, 1650, 'Month', 1500, 1, 'Unfurnished', false, false, false, true, true, 'Available', ['/images/cat-single.jpg', '/images/cat-unfurnished.jpg'], 4.9],
    [1, 'Premium Furnished Study Room Gandhi Maidan', 'Well-lit furnished room with ergonomic chair, desk lamp, bookshelf, bed, and Wi-Fi for serious exam aspirants.', 'Furnished Room', 'Students', 'Opposite Collectorate Road, Gandhi Maidan', 'Gandhi Maidan', '824101', 24.7506, 84.374, 4500, 'Month', 4500, 1, 'Furnished', true, true, false, true, true, 'Available', ['/images/hero-study-room.jpg', '/images/cat-furnished.jpg', '/images/room-bath.jpg'], 1.5],
    [2, 'Boys PG / Hostel in Ram Nagar', 'Student hostel with ventilated rooms, common dining hall, RO water, and study-friendly rules.', 'PG / Hostel', 'Boys', 'Sector B, Ram Nagar', 'Ram Nagar', '824101', 24.7571, 84.382, 3200, 'Person / Month', 2000, 2, 'Furnished', true, true, true, true, true, 'Available', ['/images/cat-pg.jpg', '/images/cat-double.jpg'], 2.4],
    [3, 'Double Sharing Room near Anugrah Nagar Park', 'Clean bright room with two separate beds, wall almirah, and attached bathroom.', 'Double Sharing', 'Students', 'Near Park, Anugrah Nagar', 'Anugrah Nagar', '824101', 24.7478, 84.3661, 1900, 'Person / Month', 1900, 2, 'Semi-Furnished', true, true, false, true, true, 'Occupied', ['/images/cat-double.jpg', '/images/room-bath.jpg'], 3.2],
    [4, 'Unfurnished Family Room in Aurangabad Town', 'Large freshly painted room with balcony and kitchen slab in a quiet family locality.', 'Unfurnished Room', 'Family', 'Near Dharmshala Road, Aurangabad Town', 'Aurangabad Town', '824101', 24.7528, 84.3758, 3200, 'Month', 3200, 2, 'Unfurnished', true, false, false, true, false, 'Available', ['/images/cat-unfurnished.jpg', '/images/cat-family.jpg'], 1.3],
    [5, 'Student PG Room with Wi-Fi Old GT Road', 'Managed hostel-style single/twin rooms near Old GT Road with regular cleaning and inverter backup.', 'PG / Hostel', 'Students', 'Near Petrol Pump, Old GT Road Area', 'Old GT Road Area', '824101', 24.756, 84.3779, 3900, 'Person / Month', 2500, 2, 'Furnished', true, true, true, true, true, 'Available', ['/images/cat-pg.jpg', '/images/hero-study-room.jpg'], 2.0],
    [6, 'Single Room with Balcony in Nawadih', 'Corner room with morning sunlight, ceiling fan, cot, and peaceful surroundings near Nawadih.', 'Single Room', 'Students', 'East Nawadih Lane 2', 'Nawadih', '824101', 24.7459, 84.3826, 2200, 'Month', 2000, 1, 'Semi-Furnished', true, false, false, true, true, 'Available', ['/images/room-var-1.jpg', '/images/cat-single.jpg'], 2.7],
    [6, 'Furnished Room in Jasoia More', 'Tidy furnished room suitable for working students and bank exam candidates near Jasoia.', 'Furnished Room', 'Anyone', 'Near School Road, Jasoia', 'Jasoia', '824101', 24.7408, 84.3629, 3100, 'Month', 3000, 1, 'Furnished', true, true, false, true, true, 'Available', ['/images/cat-furnished.jpg', '/images/room-bath.jpg'], 3.4],
    [7, 'Family Room in Daudnagar Town', 'Spacious family accommodation with double bed, almirah, attached bathroom, and parking space.', 'Family Room', 'Family', 'Near Sabzi Mandi, Daudnagar', 'Daudnagar', '824113', 25.0385, 84.3971, 4100, 'Month', 4100, 2, 'Semi-Furnished', true, false, false, true, false, 'Available', ['/images/cat-family.jpg', '/images/room-bath.jpg'], 4.5],
    [8, 'Double Sharing Budget Room Rafiganj', 'Affordable shared student room close to Rafiganj bus stop and coaching centres.', 'Double Sharing', 'Boys', 'Main Market Side, Rafiganj', 'Rafiganj', '824125', 24.8176, 84.6435, 1300, 'Person / Month', 1300, 2, 'Semi-Furnished', false, false, false, false, true, 'Available', ['/images/cat-double.jpg', '/images/room-var-1.jpg'], 4.1],
    [9, 'Comfortable Family Room near Barun', 'Well-kept spacious room ideal for small families working near Barun industrial belt.', 'Family Room', 'Family', 'Near Station Road, Barun', 'Barun', '824112', 24.861, 84.2298, 4600, 'Month', 4600, 2, 'Furnished', true, false, false, true, false, 'Occupied', ['/images/cat-family.jpg', '/images/cat-furnished.jpg'], 5.5],
  ];

  const rooms = rawRooms.map((r, idx) => {
    const owner = owners.find((o) => o.id === r[0]);
    const amenities = [];
    if (r[15]) amenities.push('Attached Bathroom');
    amenities.push('Water Supply', 'Electricity');
    if (r[16]) amenities.push('Wi-Fi');
    if (r[17]) amenities.push('Food Available');
    if (r[18]) amenities.push('Parking');
    amenities.push('Fan');
    if (r[14] !== 'Unfurnished') amenities.push('Bed');
    if (r[14] === 'Furnished') amenities.push('Study Table');
    if (r[19]) amenities.push('Student Friendly');

    return {
      id: idx + 1,
      ownerId: owner.id,
      ownerContactName: owner.fullName,
      ownerContactMobile: owner.mobile,
      ownerContactWhatsapp: owner.whatsappNumber,
      title: r[1],
      description: r[2],
      roomType: r[3],
      suitableFor: r[4],
      address: r[5],
      locality: r[6],
      city: 'Aurangabad',
      state: 'Bihar',
      pincode: r[7],
      latitude: r[8],
      longitude: r[9],
      demoDistanceKm: r[22],
      monthlyRent: r[10],
      rentUnit: r[11],
      securityDeposit: r[12],
      maintenanceCharges: 0,
      negotiable: r[10] % 200 === 0,
      numBeds: r[13],
      furnishingStatus: r[14],
      attachedBathroom: r[15],
      electricityAvailable: true,
      waterSupply: true,
      wifiAvailable: r[16],
      foodAvailable: r[17],
      parkingAvailable: r[18],
      studentFriendly: r[19],
      availabilityStatus: r[20],
      amenities,
      images: r[21].map((url, i) => ({ id: (idx + 1) * 10 + i, imageUrl: url, isCover: i === 0 })),
      isDemo: true,
      createdAt: daysAgoIso(30 - idx),
      updatedAt: daysAgoIso(Math.max(0, 15 - (idx % 15))),
    };
  });

  const inquiries = [
    [1, 'Amit Kumar (DEMO)', '9001100001', 'Is this room available from the 1st of next month? I am preparing for SSC near Gandhi Maidan.', 'New', 1],
    [1, 'Vikash Raj (DEMO)', '9001100002', 'Can I visit the room tomorrow evening around 5 PM?', 'Contacted', 2],
    [2, 'Rahul Sharma (DEMO)', '9001100003', 'Two friends looking for double sharing in Ram Nagar. Is water 24x7?', 'New', 3],
    [3, 'Priya Singh (DEMO)', '9001100004', 'Please share Wi-Fi speed and electricity billing details.', 'New', 4],
    [4, 'Deepak Kumar (DEMO)', '9001100005', 'Interested in Daudnagar student room. Is mess available nearby?', 'Contacted', 5],
    [5, 'Saurabh Verma (DEMO)', '9001100006', 'Looking for affordable sharing room near Sinha College.', 'New', 6],
    [6, 'Manish Yadav (DEMO)', '9001100007', 'Is security deposit refundable when vacating?', 'Closed', 7],
    [7, 'Rohan Gupta (DEMO)', '9001100008', 'Need a quiet single room in Nawadih for 6 months.', 'New', 8],
    [8, 'Ankit Tiwari (DEMO)', '9001100009', 'Can I keep a bicycle safely inside the campus?', 'Contacted', 9],
    [9, 'Neha Kumari (DEMO)', '9001100010', 'What are the gate timings for girls student room?', 'New', 2],
    [11, 'Arjun Mehta (DEMO)', '9001100011', 'Does ₹4,200 include both breakfast and dinner?', 'New', 4],
    [12, 'Santosh Jha (DEMO)', '9001100012', 'Family of 3 looking for a peaceful room in town.', 'Contacted', 6],
    [15, 'Pankaj Paswan (DEMO)', '9001100013', 'Available for immediate shifting in Daudnagar?', 'New', 8],
    [21, 'Shubham Mishra (DEMO)', '9001100014', 'Interested in the furnished room near Collectorate road.', 'New', 1],
    [22, 'Kunal Sinha (DEMO)', '9001100015', 'Looking for boys PG in Ram Nagar with meals.', 'Closed', 10],
  ].map((row, idx) => {
    const room = rooms.find((rm) => rm.id === row[0]);
    return {
      id: idx + 1,
      roomId: room.id,
      ownerId: room.ownerId,
      customerName: row[1],
      customerMobile: row[2],
      message: row[3],
      inquiryStatus: row[4],
      isDemo: true,
      createdAt: daysAgoIso(row[5]),
    };
  });

  const reviews = [
    [1, 'Ritesh Kumar (DEMO)', 5, 'Clean room and very cooperative owner. Great location near Gandhi Maidan.'],
    [1, 'Vivek Anand (DEMO)', 4, 'Affordable rent and steady electricity supply. Peaceful lane for study.'],
    [2, 'Abhishek Raj (DEMO)', 5, 'Best double sharing room in Ram Nagar within student budget.'],
    [3, 'Nandini Kumari (DEMO)', 5, 'Furnished room matches the photos. Wi-Fi works smoothly for online classes.'],
    [4, 'Sumit Kumar (DEMO)', 4, 'Close to college road market in Daudnagar. Good value for money.'],
    [5, 'Harsh Verma (DEMO)', 4, 'Convenient location near Ramesh Chowk. Autos are always available.'],
    [9, 'Pooja Kumari (DEMO)', 5, 'Very safe for girls. Family downstairs is helpful and respectful.'],
    [11, 'Gaurav Singh (DEMO)', 4, 'Home-style food in the PG is decent and rooms are kept tidy.'],
    [21, 'Alok Pandey (DEMO)', 5, 'Great study table and natural light. Helped me focus on exam prep.'],
    [22, 'Ravi Ranjan (DEMO)', 4, 'Good student crowd in Ram Nagar hostel. Worth the price.'],
  ].map((row, idx) => ({
    id: idx + 1,
    roomId: row[0],
    customerName: row[1],
    rating: row[2],
    comment: row[3],
    isDemo: true,
    createdAt: daysAgoIso(idx + 2),
  }));

  const contactEvents = [
    [1, 'VIEW', 2], [1, 'CALL_CLICK', 3], [1, 'WHATSAPP_CLICK', 4], [1, 'VIEW', 6],
    [9, 'VIEW', 8], [9, 'WHATSAPP_CLICK', 9], [21, 'CALL_CLICK', 11], [21, 'VIEW', 12],
    [2, 'VIEW', 5], [2, 'CALL_CLICK', 7], [3, 'WHATSAPP_CLICK', 10], [4, 'VIEW', 14],
    [1, 'CALL_CLICK', 16], [1, 'WHATSAPP_CLICK', 19], [21, 'WHATSAPP_CLICK', 22],
  ].map((row, idx) => {
    const room = rooms.find((rm) => rm.id === row[0]);
    return {
      id: idx + 1,
      roomId: room.id,
      ownerId: room.ownerId,
      eventType: row[1],
      createdAt: hoursAgoIso(row[2]),
    };
  });

  return {
    owners,
    ownerReviews,
    rooms,
    inquiries,
    reviews,
    contactEvents,
    localities: [...AURANGABAD_LOCALITIES],
    settings: {
      siteName: 'Kiraydaar',
      tagline: 'Apna Room Dhoondho, Seedha Owner Se Baat Karo.',
      defaultCity: 'Aurangabad',
      supportEmail: 'support@kiryedar.example',
      requireOwnerApproval: true,
      allowNewOwnerSignup: true,
    },
    nextIds: { owner: 15, ownerReview: 5, room: 31, inquiry: 16, review: 11, event: 16 },
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.rooms) && Array.isArray(parsed.owners)) {
        return parsed;
      }
    }
  } catch {
    // fall back to fresh seed
  }
  const fresh = buildSeedState();
  saveState(fresh);
  return fresh;
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota issues
  }
}

export function resetDemoData() {
  const fresh = buildSeedState();
  saveState(fresh);
  return fresh;
}

function getCurrentOwnerId() {
  try {
    const profile = JSON.parse(localStorage.getItem('kiryedar_owner_profile') || 'null');
    return profile?.id || null;
  } catch {
    return null;
  }
}

function stripOwnerSecrets(owner) {
  if (!owner) return null;
  const { password, ...safe } = owner;
  return safe;
}

function hydrateRoom(room, state, includeReviews = false) {
  const owner = state.owners.find((o) => o.id === room.ownerId) || {
    id: room.ownerId,
    fullName: room.ownerContactName || 'Owner (DEMO)',
    mobile: room.ownerContactMobile || '9000000001',
    whatsappNumber: room.ownerContactWhatsapp || '9000000001',
    city: room.city,
    isDemo: room.isDemo,
  };
  const images = (room.images && room.images.length > 0)
    ? room.images
    : [{ id: 1, imageUrl: '/images/cat-single.jpg', isCover: true }];
  const cover = images.find((i) => i.isCover) || images[0];

  const hydrated = {
    ...room,
    images,
    coverImageUrl: cover.imageUrl,
    distanceKm: room.demoDistanceKm ?? null,
    owner: {
      id: owner.id,
      fullName: room.ownerContactName || owner.fullName,
      mobile: room.ownerContactMobile || owner.mobile,
      whatsappNumber: room.ownerContactWhatsapp || owner.whatsappNumber || owner.mobile,
      city: owner.city,
      isDemo: owner.isDemo,
    },
    inquiryCount: state.inquiries.filter((i) => i.roomId === room.id).length,
    viewCount: state.contactEvents.filter((e) => e.roomId === room.id && e.eventType === 'VIEW').length,
    callClickCount: state.contactEvents.filter((e) => e.roomId === room.id && e.eventType === 'CALL_CLICK').length,
    whatsappClickCount: state.contactEvents.filter((e) => e.roomId === room.id && e.eventType === 'WHATSAPP_CLICK').length,
  };
  if (includeReviews) {
    hydrated.reviews = state.reviews
      .filter((rv) => rv.roomId === room.id)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
  return hydrated;
}

function hydrateInquiry(inq, state) {
  const room = state.rooms.find((r) => r.id === inq.roomId);
  return {
    ...inq,
    roomTitle: room?.title || 'Deleted Room',
    roomLocality: room?.locality || 'Aurangabad',
  };
}

function hydrateEvent(ev, state) {
  const room = state.rooms.find((r) => r.id === ev.roomId);
  return {
    ...ev,
    roomTitle: room?.title || 'Room Listing',
    roomLocality: room?.locality || 'Aurangabad',
  };
}

function makeError(message) {
  const err = new Error(message);
  err.response = { data: { error: message } };
  return err;
}

const delay = (ms = 120) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockStore = {
  async getLocalities() {
    const state = loadState();
    const set = new Set(Array.isArray(state.localities) && state.localities.length ? state.localities : AURANGABAD_LOCALITIES);
    state.rooms.forEach((r) => r.locality && set.add(r.locality));
    return { city: 'Aurangabad', state: 'Bihar', localities: Array.from(set) };
  },

  async getRoomTypes() {
    const state = loadState();
    const defaults = [
      'Single Room',
      'Double Sharing',
      'Student Room',
      'Furnished Room',
      'Unfurnished Room',
      'Family Room',
      'PG / Hostel',
    ];
    const map = new Map();
    defaults.forEach((t) => map.set(t.toLowerCase(), t));
    state.rooms
      .filter((r) => r.availabilityStatus !== 'Inactive' && r.roomType && r.roomType.trim())
      .forEach((r) => {
        const clean = r.roomType.trim();
        if (!map.has(clean.toLowerCase())) {
          map.set(clean.toLowerCase(), clean);
        }
      });
    return Array.from(map.values());
  },

  async searchRooms(params = {}) {
    await delay(40);
    const state = loadState();
    let list = state.rooms
      .filter((r) => r.availabilityStatus !== 'Inactive')
      .map((r) => hydrateRoom(r, state, false));

    if (params.city && params.city !== 'All') {
      const cityTarget = String(params.city).trim().toLowerCase();
      list = list.filter((r) => (r.city || '').trim().toLowerCase() === cityTarget);
    }
    if (params.locality && params.locality !== 'All') {
      const locTarget = String(params.locality).trim().toLowerCase();
      list = list.filter((r) => (r.locality || '').trim().toLowerCase() === locTarget);
    }
    if (params.roomType && params.roomType !== 'All') {
      const rt = String(params.roomType).trim().toLowerCase();
      // Exact trimmed match first so "Furnished Room" never wrongly matches "Unfurnished Room"
      list = list.filter((r) => (r.roomType || '').trim().toLowerCase() === rt);
    }
    if (params.minRent !== undefined && params.minRent !== '') {
      const min = Number(params.minRent);
      if (!Number.isNaN(min)) list = list.filter((r) => Number(r.monthlyRent) >= min);
    }
    if (params.maxRent !== undefined && params.maxRent !== '') {
      const max = Number(params.maxRent);
      if (!Number.isNaN(max)) list = list.filter((r) => Number(r.monthlyRent) <= max);
    }
    if (params.furnishingStatus && params.furnishingStatus !== 'All') {
      const furn = String(params.furnishingStatus).trim().toLowerCase();
      list = list.filter((r) => (r.furnishingStatus || '').trim().toLowerCase() === furn);
    }
    if (params.attachedBathroom === true || params.attachedBathroom === 'true') {
      list = list.filter((r) => Boolean(r.attachedBathroom));
    }
    if (params.foodAvailable === true || params.foodAvailable === 'true') {
      list = list.filter((r) => Boolean(r.foodAvailable));
    }
    if (params.wifiAvailable === true || params.wifiAvailable === 'true') {
      list = list.filter((r) => Boolean(r.wifiAvailable));
    }
    if (params.studentFriendly === true || params.studentFriendly === 'true') {
      list = list.filter((r) => Boolean(r.studentFriendly));
    }
    if (params.availableNow === true || params.availableNow === 'true') {
      list = list.filter((r) => r.availabilityStatus === 'Available');
    }
    if (params.q && params.q.trim()) {
      const q = params.q.trim().toLowerCase();
      list = list.filter(
        (r) =>
          (r.title || '').toLowerCase().includes(q) ||
          (r.locality || '').toLowerCase().includes(q) ||
          (r.address || '').toLowerCase().includes(q) ||
          (r.description || '').toLowerCase().includes(q) ||
          (r.roomType || '').toLowerCase().includes(q)
      );
    }

    if (params.lat && params.lng) {
      const lat = Number(params.lat);
      const lng = Number(params.lng);
      list = list.map((r) => ({
        ...r,
        distanceKm:
          r.latitude != null && r.longitude != null
            ? Math.round(haversineKm(lat, lng, r.latitude, r.longitude) * 10) / 10
            : r.distanceKm,
      }));
    }
    if (params.maxDistanceKm && Number(params.maxDistanceKm) > 0) {
      const maxD = Number(params.maxDistanceKm);
      list = list.filter((r) => r.distanceKm != null && r.distanceKm <= maxD);
    }

    const sort = (params.sort || 'newest').toLowerCase();
    if (sort === 'price_asc') list.sort((a, b) => a.monthlyRent - b.monthlyRent);
    else if (sort === 'price_desc') list.sort((a, b) => b.monthlyRent - a.monthlyRent);
    else if (sort === 'distance') list.sort((a, b) => (a.distanceKm ?? 999) - (b.distanceKm ?? 999));
    else list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const page = Math.max(0, Number(params.page || 0));
    const size = Math.max(1, Number(params.size || 12));
    const totalElements = list.length;
    const totalPages = Math.ceil(totalElements / size);
    const content = list.slice(page * size, page * size + size);

    return { content, page, size, totalElements, totalPages };
  },

  async getRoomById(id) {
    await delay(60);
    const state = loadState();
    const room = state.rooms.find((r) => Number(r.id) === Number(id));
    if (!room) throw makeError('Room listing not found.');
    return hydrateRoom(room, state, true);
  },

  async submitInquiry(payload) {
    await delay(150);
    const state = loadState();
    const room = state.rooms.find((r) => Number(r.id) === Number(payload.roomId));
    if (!room) throw makeError('Room not found.');

    const inquiry = {
      id: state.nextIds.inquiry++,
      roomId: room.id,
      ownerId: room.ownerId,
      customerName: payload.customerName.trim(),
      customerMobile: String(payload.customerMobile).replace(/[^0-9]/g, ''),
      message: payload.message.trim(),
      inquiryStatus: 'New',
      isDemo: false,
      createdAt: new Date().toISOString(),
    };
    state.inquiries.unshift(inquiry);
    saveState(state);
    return hydrateInquiry(inquiry, state);
  },

  async recordContactEvent(roomId, eventType) {
    const state = loadState();
    const room = state.rooms.find((r) => Number(r.id) === Number(roomId));
    if (!room) return null;
    const ev = {
      id: state.nextIds.event++,
      roomId: room.id,
      ownerId: room.ownerId,
      eventType,
      createdAt: new Date().toISOString(),
    };
    state.contactEvents.unshift(ev);
    saveState(state);
    return ev;
  },

  async registerOwner(payload) {
    await delay(150);
    const state = loadState();
    const email = payload.email.trim().toLowerCase();
    const mobile = String(payload.mobile).replace(/[^0-9]/g, '');

    if (payload.password !== payload.confirmPassword) {
      throw makeError('Passwords do not match.');
    }
    if (state.owners.some((o) => o.email.toLowerCase() === email)) {
      throw makeError('An owner account with this email already exists.');
    }
    if (state.owners.some((o) => o.mobile === mobile)) {
      throw makeError('An owner account with this mobile number already exists.');
    }

    const requireApproval = state.settings?.requireOwnerApproval !== false;
    const owner = {
      id: state.nextIds.owner++,
      fullName: payload.fullName.trim(),
      email,
      mobile,
      whatsappNumber: String(payload.whatsappNumber || mobile).replace(/[^0-9]/g, ''),
      password: payload.password,
      role: 'OWNER',
      city: payload.city || 'Aurangabad',
      address: payload.address || '',
      approvalStatus: requireApproval ? 'Pending' : 'Approved',
      accountStatus: 'Active',
      idProofNote: requireApproval ? 'Submitted via registration form — pending admin review' : 'Auto-approved',
      isDemo: false,
      createdAt: new Date().toISOString(),
    };
    state.owners.unshift(owner);
    saveState(state);
    return {
      pendingApproval: requireApproval,
      token: requireApproval ? null : `mock-jwt-owner-${owner.id}-${Date.now()}`,
      owner: stripOwnerSecrets(owner),
      message: requireApproval
        ? 'Registration submitted! Your account is pending Super Admin approval before you can log in.'
        : 'Registration successful.',
    };
  },

  async loginOwner(payload) {
    await delay(150);
    const state = loadState();
    const id = (payload.identifier || payload.email || payload.mobile || '').trim().toLowerCase();
    const digits = id.replace(/[^0-9]/g, '');
    const owner = state.owners.find(
      (o) => o.email.toLowerCase() === id || (digits && o.mobile === digits)
    );
    if (!owner || owner.password !== payload.password) {
      throw makeError('Invalid email/mobile or password. Demo password is Owner@123');
    }
    const appStatus = owner.approvalStatus || 'Approved';
    if (appStatus === 'Pending') {
      throw makeError('Your owner registration is still pending Super Admin approval.');
    }
    if (appStatus === 'Rejected') {
      throw makeError('Your owner registration was rejected by Super Admin. Please contact support.');
    }
    if (owner.accountStatus === 'Suspended' || owner.status === 'Blocked') {
      throw makeError('Your owner account has been suspended by Super Admin.');
    }
    return {
      token: `mock-jwt-owner-${owner.id}-${Date.now()}`,
      owner: stripOwnerSecrets(owner),
      message: 'Login successful.',
    };
  },

  async forgotPassword(identifier) {
    await delay(120);
    return {
      message: `Demo mode: No backend email server is connected. Demo owner accounts use password "Owner@123". Request noted for ${identifier || 'your account'}.`,
    };
  },

  async getDashboard() {
    await delay(80);
    const ownerId = getCurrentOwnerId();
    const state = loadState();
    const myRooms = state.rooms.filter((r) => r.ownerId === ownerId);
    const myInq = state.inquiries
      .filter((i) => i.ownerId === ownerId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const myEvents = state.contactEvents
      .filter((e) => e.ownerId === ownerId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return {
      totalRooms: myRooms.length,
      availableRooms: myRooms.filter((r) => r.availabilityStatus === 'Available').length,
      occupiedRooms: myRooms.filter((r) => r.availabilityStatus === 'Occupied').length,
      inactiveRooms: myRooms.filter((r) => r.availabilityStatus === 'Inactive').length,
      totalInquiries: myInq.length,
      newInquiries: myInq.filter((i) => i.inquiryStatus === 'New').length,
      totalViews: myEvents.filter((e) => e.eventType === 'VIEW').length,
      totalCallClicks: myEvents.filter((e) => e.eventType === 'CALL_CLICK').length,
      totalWhatsappClicks: myEvents.filter((e) => e.eventType === 'WHATSAPP_CLICK').length,
      recentRooms: myRooms
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5)
        .map((r) => hydrateRoom(r, state, false)),
      recentInquiries: myInq.slice(0, 10).map((i) => hydrateInquiry(i, state)),
      recentContactEvents: myEvents.slice(0, 15).map((e) => hydrateEvent(e, state)),
    };
  },

  async getProfile() {
    const ownerId = getCurrentOwnerId();
    const state = loadState();
    const owner = state.owners.find((o) => o.id === ownerId);
    if (!owner) throw makeError('Owner not found.');
    return stripOwnerSecrets(owner);
  },

  async updateProfile(payload) {
    await delay(120);
    const ownerId = getCurrentOwnerId();
    const state = loadState();
    const owner = state.owners.find((o) => o.id === ownerId);
    if (!owner) throw makeError('Owner not found.');
    owner.fullName = payload.fullName.trim();
    owner.mobile = String(payload.mobile).replace(/[^0-9]/g, '');
    owner.whatsappNumber = String(payload.whatsappNumber || owner.mobile).replace(/[^0-9]/g, '');
    owner.city = payload.city || 'Aurangabad';
    owner.address = payload.address || '';
    if (payload.profileImageUrl !== undefined) {
      owner.profileImageUrl = payload.profileImageUrl;
    }
    saveState(state);
    return stripOwnerSecrets(owner);
  },

  async getMyRooms() {
    await delay(60);
    const ownerId = getCurrentOwnerId();
    const state = loadState();
    return state.rooms
      .filter((r) => r.ownerId === ownerId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .map((r) => hydrateRoom(r, state, false));
  },

  async getMyRoom(id) {
    const ownerId = getCurrentOwnerId();
    const state = loadState();
    const room = state.rooms.find((r) => Number(r.id) === Number(id) && r.ownerId === ownerId);
    if (!room) throw makeError('Room not found or access denied.');
    return hydrateRoom(room, state, true);
  },

  async createRoom(payload) {
    await delay(150);
    const ownerId = getCurrentOwnerId();
    const state = loadState();
    const owner = state.owners.find((o) => o.id === ownerId);
    if (!owner) throw makeError('Please log in as an owner first.');

    const coords = LOCALITY_COORDS[payload.locality] || [24.7536, 84.3742];
    const imgs = payload.imageUrls?.length ? payload.imageUrls : ['/images/cat-single.jpg'];
    const covIdx = payload.coverImageIndex || 0;
    const roomId = state.nextIds.room++;

    const room = {
      id: roomId,
      ownerId: owner.id,
      ownerContactName: payload.ownerContactName || owner.fullName,
      ownerContactMobile: payload.ownerContactMobile || owner.mobile,
      ownerContactWhatsapp: payload.ownerContactWhatsapp || owner.whatsappNumber || owner.mobile,
      title: payload.title.trim(),
      description: payload.description.trim(),
      roomType: payload.roomType,
      suitableFor: payload.suitableFor || 'Students',
      address: payload.address.trim(),
      locality: payload.locality,
      city: payload.city || 'Aurangabad',
      state: payload.state || 'Bihar',
      pincode: payload.pincode || '824101',
      latitude: payload.latitude ?? coords[0],
      longitude: payload.longitude ?? coords[1],
      demoDistanceKm: 1.5,
      monthlyRent: Number(payload.monthlyRent),
      rentUnit: payload.rentUnit || 'Month',
      securityDeposit: Number(payload.securityDeposit || 0),
      maintenanceCharges: Number(payload.maintenanceCharges || 0),
      negotiable: Boolean(payload.negotiable),
      numBeds: Number(payload.numBeds || 1),
      furnishingStatus: payload.furnishingStatus || 'Semi-Furnished',
      attachedBathroom: Boolean(payload.attachedBathroom),
      electricityAvailable: payload.electricityAvailable !== false,
      waterSupply: payload.waterSupply !== false,
      wifiAvailable: Boolean(payload.wifiAvailable),
      foodAvailable: Boolean(payload.foodAvailable),
      parkingAvailable: Boolean(payload.parkingAvailable),
      studentFriendly: payload.studentFriendly !== false,
      availabilityStatus: payload.availabilityStatus || 'Available',
      amenities: payload.amenities || [],
      images: imgs.map((url, i) => ({ id: roomId * 100 + i, imageUrl: url, isCover: i === covIdx })),
      isDemo: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    state.rooms.unshift(room);
    saveState(state);
    return hydrateRoom(room, state, true);
  },

  async updateRoom(id, payload) {
    await delay(150);
    const ownerId = getCurrentOwnerId();
    const state = loadState();
    const idx = state.rooms.findIndex((r) => Number(r.id) === Number(id) && r.ownerId === ownerId);
    if (idx === -1) throw makeError('Room not found or access denied.');
    const existing = state.rooms[idx];
    const imgs = payload.imageUrls?.length
      ? payload.imageUrls
      : existing.images.map((i) => i.imageUrl);
    const covIdx = payload.coverImageIndex || 0;

    state.rooms[idx] = {
      ...existing,
      ...payload,
      id: existing.id,
      ownerId: existing.ownerId,
      monthlyRent: Number(payload.monthlyRent),
      securityDeposit: Number(payload.securityDeposit || 0),
      maintenanceCharges: Number(payload.maintenanceCharges || 0),
      numBeds: Number(payload.numBeds || 1),
      images: imgs.map((url, i) => ({ id: existing.id * 100 + i, imageUrl: url, isCover: i === covIdx })),
      updatedAt: new Date().toISOString(),
    };
    saveState(state);
    return hydrateRoom(state.rooms[idx], state, true);
  },

  async deleteRoom(id) {
    await delay(100);
    const ownerId = getCurrentOwnerId();
    const state = loadState();
    state.rooms = state.rooms.filter((r) => !(Number(r.id) === Number(id) && r.ownerId === ownerId));
    state.inquiries = state.inquiries.filter((i) => Number(i.roomId) !== Number(id));
    state.contactEvents = state.contactEvents.filter((e) => Number(e.roomId) !== Number(id));
    saveState(state);
    return { message: 'Room deleted.' };
  },

  async updateRoomAvailability(id, availabilityStatus) {
    const ownerId = getCurrentOwnerId();
    const state = loadState();
    const room = state.rooms.find((r) => Number(r.id) === Number(id) && r.ownerId === ownerId);
    if (!room) throw makeError('Room not found.');
    room.availabilityStatus = availabilityStatus;
    room.updatedAt = new Date().toISOString();
    saveState(state);
    return hydrateRoom(room, state, false);
  },

  async uploadRoomImages(files) {
    const urls = await Promise.all(
      files.map(
        (file) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result));
            reader.onerror = () => resolve('/images/cat-single.jpg');
            reader.readAsDataURL(file);
          })
      )
    );
    return { urls };
  },

  async getInquiries() {
    await delay(60);
    const ownerId = getCurrentOwnerId();
    const state = loadState();
    return state.inquiries
      .filter((i) => i.ownerId === ownerId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .map((i) => hydrateInquiry(i, state));
  },

  async updateInquiryStatus(id, inquiryStatus) {
    const ownerId = getCurrentOwnerId();
    const state = loadState();
    const inq = state.inquiries.find((i) => Number(i.id) === Number(id) && i.ownerId === ownerId);
    if (!inq) throw makeError('Inquiry not found.');
    inq.inquiryStatus = inquiryStatus;
    saveState(state);
    return hydrateInquiry(inq, state);
  },

  // ===========================================================================
  // Super Admin Operations (Frontend Local Demo Store)
  // ===========================================================================
  async adminLogin(identifier, password) {
    await delay(140);
    const id = String(identifier || '').trim().toLowerCase();
    if (
      (id === 'admin@kiryedar.com' || id === 'admin' || id === 'superadmin') &&
      password === 'Admin@123'
    ) {
      return {
        token: `superadmin-demo-${Date.now()}`,
        admin: {
          name: 'Super Admin',
          email: 'admin@kiryedar.com',
          role: 'SUPER_ADMIN',
          loginAt: new Date().toISOString(),
        },
      };
    }
    throw makeError('Invalid admin email/username or password. Demo: admin@kiryedar.com / Admin@123');
  },

  getAdminDashboardData() {
    const state = loadState();
    const allOwners = state.owners
      .slice()
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .map((o) => ({
        ...stripOwnerSecrets(o),
        approvalStatus: o.approvalStatus || 'Approved',
        accountStatus: o.accountStatus || (o.status === 'Blocked' ? 'Suspended' : 'Active'),
        idProofNote: o.idProofNote || 'Registration record',
      }));

    const pendingRequests = allOwners.filter((o) => o.approvalStatus === 'Pending');
    const rejectedRequests = allOwners.filter((o) => o.approvalStatus === 'Rejected');
    const approvedOwners = allOwners.filter((o) => o.approvalStatus === 'Approved');

    const ownerReviews = (Array.isArray(state.ownerReviews) ? state.ownerReviews : [])
      .slice()
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return {
      kpis: {
        totalOwners: allOwners.length,
        pendingCount: pendingRequests.length,
        approvedCount: approvedOwners.length,
        activeCount: approvedOwners.filter((o) => o.accountStatus !== 'Suspended').length,
        suspendedCount: approvedOwners.filter((o) => o.accountStatus === 'Suspended').length,
        rejectedCount: rejectedRequests.length,
        ownerReviewsCount: ownerReviews.length,
      },
      allOwners,
      pendingRequests,
      rejectedRequests,
      approvedOwners,
      ownerReviews,
      settings: state.settings || {
        siteName: 'Kiraydaar',
        tagline: 'Apna Room Dhoondho, Seedha Owner Se Baat Karo.',
        defaultCity: 'Aurangabad',
        supportEmail: 'support@kiryedar.example',
        requireOwnerApproval: true,
        allowNewOwnerSignup: true,
      },
    };
  },

  adminSetOwnerApproval(ownerId, approvalStatus, note) {
    const state = loadState();
    const owner = state.owners.find((o) => o.id === Number(ownerId));
    if (owner) {
      owner.approvalStatus = approvalStatus;
      if (approvalStatus === 'Approved') {
        owner.accountStatus = 'Active';
        owner.status = 'Active';
      } else if (approvalStatus === 'Rejected') {
        owner.accountStatus = 'Inactive';
      }
      if (note !== undefined && note !== '') {
        owner.idProofNote = note;
      }
      saveState(state);
    }
    return this.getAdminDashboardData();
  },

  adminToggleOwnerStatus(ownerId) {
    const state = loadState();
    const owner = state.owners.find((o) => o.id === Number(ownerId));
    if (owner) {
      const currentlySuspended = owner.accountStatus === 'Suspended' || owner.status === 'Blocked';
      owner.accountStatus = currentlySuspended ? 'Active' : 'Suspended';
      owner.status = currentlySuspended ? 'Active' : 'Blocked';
      saveState(state);
    }
    return this.getAdminDashboardData();
  },

  adminDeleteOwner(ownerId) {
    const state = loadState();
    const idNum = Number(ownerId);
    const removedRoomIds = new Set(state.rooms.filter((r) => r.ownerId === idNum).map((r) => r.id));
    state.owners = state.owners.filter((o) => o.id !== idNum);
    state.rooms = state.rooms.filter((r) => r.ownerId !== idNum);
    state.inquiries = state.inquiries.filter((i) => i.ownerId !== idNum && !removedRoomIds.has(i.roomId));
    state.contactEvents = state.contactEvents.filter((e) => e.ownerId !== idNum && !removedRoomIds.has(e.roomId));
    state.reviews = state.reviews.filter((rv) => !removedRoomIds.has(rv.roomId));
    if (Array.isArray(state.ownerReviews)) {
      state.ownerReviews = state.ownerReviews.filter((orv) => orv.ownerId !== idNum);
    }
    saveState(state);
    return this.getAdminDashboardData();
  },

  adminAddOwnerReview({ ownerId, rating, tag, comment }) {
    const state = loadState();
    if (!Array.isArray(state.ownerReviews)) state.ownerReviews = [];
    if (!state.nextIds.ownerReview) state.nextIds.ownerReview = state.ownerReviews.length + 1;
    const owner = state.owners.find((o) => o.id === Number(ownerId));
    if (!owner) return this.getAdminDashboardData();
    state.ownerReviews.unshift({
      id: state.nextIds.ownerReview++,
      ownerId: owner.id,
      ownerName: owner.fullName,
      rating: Number(rating || 5),
      tag: tag || 'Admin Review',
      comment: String(comment || '').trim(),
      status: 'Approved',
      createdAt: new Date().toISOString(),
    });
    saveState(state);
    return this.getAdminDashboardData();
  },

  adminToggleOwnerReviewStatus(reviewId) {
    const state = loadState();
    if (!Array.isArray(state.ownerReviews)) state.ownerReviews = [];
    const rv = state.ownerReviews.find((r) => r.id === Number(reviewId));
    if (rv) {
      rv.status = rv.status === 'Flagged' ? 'Approved' : 'Flagged';
      saveState(state);
    }
    return this.getAdminDashboardData();
  },

  adminDeleteOwnerReview(reviewId) {
    const state = loadState();
    if (!Array.isArray(state.ownerReviews)) state.ownerReviews = [];
    state.ownerReviews = state.ownerReviews.filter((r) => r.id !== Number(reviewId));
    saveState(state);
    return this.getAdminDashboardData();
  },

  adminSaveSettings(settings) {
    const state = loadState();
    state.settings = { ...(state.settings || {}), ...settings };
    saveState(state);
    return this.getAdminDashboardData();
  },

  adminExportJson() {
    const state = loadState();
    return JSON.stringify(
      {
        owners: state.owners.map(stripOwnerSecrets),
        ownerReviews: state.ownerReviews || [],
        settings: state.settings || {},
      },
      null,
      2
    );
  },
};
