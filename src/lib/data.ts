import { type WorkerProfile, type Testimonial, type ServiceCategory, type SubService } from './types';

function createDeterministicRandom(seed: number) {
  let state = seed;
  return function() {
    const x = Math.sin(state++) * 10000;
    return x - Math.floor(x);
  };
}

export const workers: WorkerProfile[] = [
  {
    id: '1',
    name: 'Arjun Kumar',
    avatarUrl: 'https://picsum.photos/seed/plumber-guy/200',
    location: 'Chennai, TN',
    minRate: 1200,
    maxRate: 1800,
    bio: 'Licensed Master Plumber with over 15 years of experience in residential and commercial plumbing. No job is too big or too small.',
    skills: ['Plumbing', 'Pipe Fitting', 'Drain Cleaning', 'Water Heater Installation'],
    specialties: ['Leak Detection', 'Emergency Repairs'],
    experience: '15+ Years Experience',
    averageRating: 4.9,
    totalReviews: 128,
    verificationStatus: true,
    licenses: ['Master Plumber License #12345'],
    portfolio: [
      { url: 'https://picsum.photos/seed/plumbing-work1/400', caption: 'Modern Bathroom Sink', hint: 'bathroom sink' },
      { url: 'https://picsum.photos/seed/plumbing-work2/400', caption: 'Water Heater Setup', hint: 'water heater' },
      { url: 'https://picsum.photos/seed/plumbing-work3/400', caption: 'Pipe Repair', hint: 'pipe repair' },
    ],
    reviews: [
      { id: 'r1', author: 'Aarav', rating: 5, comment: 'Arjun was fantastic! He fixed our leak in no time. Highly professional and courteous.', date: '2023-10-15' },
      { id: 'r2', author: 'Isha', rating: 4.5, comment: 'Great service, very knowledgeable. A bit pricey but worth it for the quality of work.', date: '2023-09-20' },
    ],
    availability: 'Full-time',
  },
  {
    id: '2',
    name: 'Priya Sharma',
    avatarUrl: 'https://picsum.photos/seed/electrician-gal/200',
    location: 'Bengaluru, KA',
    minRate: 1800,
    maxRate: 2500,
    bio: 'Certified Electrician specializing in smart home installations and custom lighting solutions. Passionate about safety and modern technology.',
    skills: ['Electrical Wiring', 'Lighting Installation', 'Smart Home Setup', 'Panel Upgrades'],
    specialties: ['EV Charger Installation', 'Home Automation'],
    experience: '10 Years Experience',
    averageRating: 4.8,
    totalReviews: 95,
    verificationStatus: true,
    licenses: ['Certified Electrician #E54321'],
    portfolio: [
      { url: 'https://picsum.photos/seed/electric-work1/400', caption: 'Living Room Lighting', hint: 'living room' },
      { url: 'https://picsum.photos/seed/electric-work2/400', caption: 'Smart Thermostat', hint: 'thermostat wall' },
      { url: 'https://picsum.photos/seed/electric-work3/400', caption: 'Breaker Panel', hint: 'breaker box' },
    ],
    reviews: [
      { id: 'r3', author: 'Kabir', rating: 5, comment: 'Priya did an amazing job with our smart home setup. Everything works perfectly!', date: '2023-11-01' },
    ],
    availability: 'Weekends only',
  },
  {
    id: '3',
    name: 'Vikram Singh',
    avatarUrl: 'https://picsum.photos/seed/painter-man/200',
    location: 'Hyderabad, TG',
    minRate: 800,
    maxRate: 1200,
    bio: 'Professional painter with a keen eye for detail and a commitment to quality finishes. I treat every home like it\'s my own.',
    skills: ['Interior Painting', 'Exterior Painting', 'Drywall Repair', 'Color Consulting'],
    specialties: ['Cabinet Refinishing', 'Faux Finishes'],
    experience: '8 Years Experience',
    averageRating: 4.7,
    totalReviews: 76,
    verificationStatus: true,
    licenses: ['Painting Contractor License #P9876'],
    portfolio: [
      { url: 'https://picsum.photos/seed/painting-work1/400', caption: 'Bedroom Repaint', hint: 'bedroom painting' },
      { url: 'https://picsum.photos/seed/painting-work2/400', caption: 'Exterior Work', hint: 'house exterior' },
      { url: 'https://picsum.photos/seed/painting-work3/400', caption: 'Kitchen Cabinets', hint: 'kitchen cabinets' },
    ],
    reviews: [
      { id: 'r4', author: 'Meera', rating: 5, comment: 'Vikram and his team were incredible. The paint job is flawless.', date: '2023-10-28' },
    ],
    availability: 'Full-time',
  },
  {
    id: '4',
    name: 'Ananya Reddy',
    avatarUrl: 'https://picsum.photos/seed/handy-woman/200',
    location: 'Kochi, KL',
    minRate: 1000,
    maxRate: 1500,
    bio: 'All-around handywoman for all your home repair and assembly needs. Efficient, reliable, and friendly service guaranteed.',
    skills: ['Furniture Assembly', 'TV Mounting', 'General Repairs', 'Carpentry'],
    specialties: ['Custom Shelving', 'Deck Repair'],
    experience: '5 Years Experience',
    averageRating: 4.9,
    totalReviews: 150,
    verificationStatus: false,
    licenses: [],
    portfolio: [
      { url: 'https://picsum.photos/seed/handy-work1/400', caption: 'Custom Bookshelf', hint: 'bookshelf interior' },
      { url: 'https://picsum.photos/seed/handy-work2/400', caption: 'Mounted TV', hint: 'tv wall' },
      { url: 'https://picsum.photos/seed/handy-work3/400', caption: 'Deck Staining', hint: 'deck wood' },
    ],
    reviews: [
        { id: 'r5', author: 'Rohan', rating: 5, comment: 'Ananya assembled all my new furniture in record time. She\'s amazing!', date: '2023-11-05' },
    ],
    availability: 'Part-time',
  },
  ...Array.from({ length: 96 }, (_, i) => {
    const id = (i + 5).toString();
    const seed = i + 5;
    const random = createDeterministicRandom(seed);

    const names = [
      'Ravi Kumar', 'Lakshmi Patel', 'Suresh Menon', 'Geetha Rao', 'Prakash Nair', 'Sita Iyer',
      'Murali Krishna', 'Deepa Reddy', 'Ganesh Pillai', 'Kavita Kumar', 'Vijay Mohan', 'Anitha Shenoy',
      'Santosh Hegde', 'Meenakshi Murthy', 'Hari Prasad', 'Vanitha Bhat', 'Karthik Rao', 'Pooja Menon',
      'Srinivas Gupta', 'Jayanthi Reddy', 'Bala Subramanian', 'Latha Nair', 'Rajesh Iyer', 'Shanti Pillai',
      'Anand Sharma', 'Sudha Murthy', 'Krishna Kumar', 'Radha Menon', 'Gopalakrishna Reddy', 'Sarala Devi',
      'Mohan Rao', 'Usha Rani', 'Nagesh Bhat', 'Sumathi Nair', 'Venkatesh Iyer', 'Girija Prasad',
      'Chandra Shekhar', 'Nirmala Rao', 'Satish Kumar', 'Leela Menon', 'Madan Mohan', 'Gayathri Reddy',
      'Ramesh Pillai', 'Shobha Hegde', 'Ashok Kumar', 'Jyothi Sharma', 'Sridhar Rao', 'Kamala Murthy',
      'Diwakar Nair', 'Amrita Iyer', 'Jagadish Prasad', 'Vimala Bhat', 'Kiran Kumar', 'Padma Menon',
      'Harish Reddy', 'Swathi Pillai', 'Eshwar Rao', 'Nandini Sharma', 'Praveen Kumar', 'Renuka Murthy',
      'Thirupathi aiah', 'Vani Shree', 'Mahesh Kumar', 'Indira Devi', 'Ramakrishna Reddy', 'Sujatha Rao',
      'Sai Kumar', 'Bhargavi Menon', 'Lokesh Nair', 'Swarna Latha', 'Tilak Varma', 'Parvathi Iyer',
      'Arun Kumar', 'Divya Reddy', 'Bhaskar Rao', 'Meena Pillai', 'Dinesh Kumar', 'Shailaja Hegde',
      'Kishore Sharma', 'Ranjani Murthy', 'Uday Kumar', 'Varalakshmi Rao', 'Naresh Menon', 'Tejaswini Iyer',
      'Pradeep Kumar', 'Anuradha Reddy', 'Sunil Kumar', 'Vasudha Nair', 'Ranjith Kumar', 'Srilatha Pillai',
      'Sudhakar Rao', 'Madhuri Sharma', 'Chiranjeevi Kumar', 'Sowmya Murthy', 'Trinadh Rao', 'Rajeshwari'
    ];
    const locations = [
      'Visakhapatnam, AP', 'Vijayawada, AP', 'Tirupati, AP', 'Guntur, AP',
      'Bengaluru, KA', 'Mysuru, KA', 'Mangaluru, KA', 'Hubballi, KA',
      'Kochi, KL', 'Thiruvananthapuram, KL', 'Kozhikode, KL', 'Thrissur, KL',
      'Chennai, TN', 'Coimbatore, TN', 'Madurai, TN', 'Tiruchirappalli, TN',
      'Hyderabad, TG', 'Warangal, TG', 'Nizamabad, TG', 'Karimnagar, TG',
      'Puducherry, PY'
    ];
    const skills = [
      ['Plumbing', 'Pipe Fitting', 'Drain Cleaning'],
      ['Electrical Wiring', 'Lighting Installation', 'Fan Installation'],
      ['Interior Painting', 'Exterior Painting', 'Wall Texture'],
      ['Furniture Assembly', 'TV Mounting', 'General Repairs'],
      ['Carpentry', 'Wood Polishing', 'Cabinet Making'],
      ['AC Service & Repair', 'AC Installation', 'AC Uninstallation'],
      ['Washing Machine Repair', 'Refrigerator Repair', 'Appliance Repair'],
      ['Pest Control', 'Termite Control', 'Bed Bug Control'],
      ['Home Cleaning', 'Deep Cleaning', 'Bathroom Cleaning'],
      ['Waterproofing', 'Terrace Waterproofing', 'Bathroom Waterproofing'],
    ];
    const specialties = [
      ['Emergency Repairs', 'Leak Detection'],
      ['Smart Home Setup', 'Panel Upgrades'],
      ['Faux Finishes', 'Decorative Painting'],
      ['Custom Shelving', 'Deck Repair'],
      ['Custom Furniture', 'Door Repair'],
      ['AC Gas Refilling', 'AC PCB Repair'],
      ['Microwave Repair', 'Geyser Repair'],
      ['Cockroach Control', 'Rodent Control'],
      ['Kitchen Cleaning', 'Sofa Cleaning'],
      ['Basement Waterproofing', 'Wall Dampness Treatment'],
    ];
    const availabilities: ('Full-time' | 'Part-time' | 'Weekends only')[] = ['Full-time', 'Part-time', 'Weekends only'];
    const randomChoice = (arr: any[]) => arr[Math.floor(random() * arr.length)];
    const minRate = Math.floor(random() * (2000 - 500 + 1)) + 500;
    const maxRate = minRate + Math.floor(random() * (1500 - 300 + 1)) + 300;
    const averageRating = Math.round((random() * (5 - 3.5) + 3.5) * 10) / 10;
    const totalReviews = Math.floor(random() * 200) + 10;

    const workerSkills = randomChoice(skills);
    const reviewAuthors = ['Sanjay', 'Priya', 'Amit', 'Sunita'];

    return {
      id,
      name: names[i % names.length],
      avatarUrl: `https://picsum.photos/seed/worker-${id}/200`,
      location: randomChoice(locations),
      minRate,
      maxRate,
      bio: `Experienced and reliable professional specializing in ${workerSkills.join(', ')}. Committed to providing top-notch service and customer satisfaction.`,
      skills: workerSkills,
      specialties: randomChoice(specialties),
      experience: `${Math.floor(random() * 18) + 2} Years Experience`,
      averageRating,
      totalReviews,
      verificationStatus: random() > 0.3,
      licenses: random() > 0.5 ? [`Trade License #${Math.floor(random() * 90000) + 10000}`] : [],
      portfolio: [
        { url: `https://picsum.photos/seed/work-${id}-a/400`, caption: 'Recent Project', hint: 'home repair' },
        { url: `https://picsum.photos/seed/work-${id}-b/400`, caption: 'Completed Work', hint: 'construction work' },
        { url: `https://picsum.photos/seed/work-${id}-c/400`, caption: 'Customer Site', hint: 'house interior' },
      ],
      reviews: [
        { id: `r-${id}-1`, author: randomChoice(reviewAuthors), rating: Math.round((random() * (5 - 4) + 4) * 10) / 10, comment: 'Did a great job, very efficient and professional.', date: `2023-0${Math.floor(random() * 9) + 1}-${String(Math.floor(random() * 28) + 1).padStart(2, '0')}` },
      ],
      availability: randomChoice(availabilities),
    };
  })
];


export const testimonials: Testimonial[] = [
    {
        id: 't1',
        name: 'Sunita R.',
        location: 'Bengaluru, KA',
        avatarUrl: 'https://picsum.photos/seed/sarah-l/100',
        rating: 5,
        quote: "Finding a trustworthy plumber used to be a nightmare. Thanks to Seva Setu, I connected with Arjun who was professional, on-time, and fixed my issue in under an hour. I'm never using another service!",
    },
    {
        id: 't2',
        name: 'Rajesh K.',
        location: 'Chennai, TN',
        avatarUrl: 'https://picsum.photos/seed/michael-b/100',
        rating: 5,
        quote: "The AI Matchmaker is genius! I described my need for a custom bookshelf, and it matched me with Ananya. Her work was exceptional, and she was a pleasure to work with. Highly recommend this platform.",
    },
    {
        id: 't3',
        name: 'Deepa M.',
        location: 'Hyderabad, TG',
        avatarUrl: 'https://picsum.photos/seed/jessica-p/100',
        rating: 4.5,
        quote: "I was hesitant to paint the exterior of my house myself. The DIY Advisor gave me the confidence and steps I needed. The safety warnings were especially helpful. My house looks brand new!",
    },
    {
        id: 't4',
        name: 'Vijay P.',
        location: 'Kochi, KL',
        avatarUrl: 'https://picsum.photos/seed/kevin-g/100',
        rating: 5,
        quote: "The verification checkmark gave me peace of mind when hiring an electrician. Priya was fantastic and installed our new ceiling fans perfectly. The whole process was smooth and transparent.",
    },
    {
        id: 't5',
        name: 'Lakshmi V.',
        location: 'Coimbatore, TN',
        avatarUrl: 'https://picsum.photos/seed/olivia-r/100',
        rating: 5,
        quote: "Seva Setu's directory is so easy to navigate. I found a local painter, Vikram, within minutes. His profile was detailed, and the reviews were spot on. The quality of his work exceeded my expectations.",
    },
     {
        id: 't6',
        name: 'Nikhil S.',
        location: 'Visakhapatnam, AP',
        avatarUrl: 'https://picsum.photos/seed/daniel-t/100',
        rating: 4,
        quote: "I used the AI Chatbot to ask about the booking process, and it gave me a clear answer instantly. It's great to have that kind of support available 24/7. Made me feel much more comfortable using the platform.",
    },
];

export const serviceCategoriesData: ServiceCategory[] = [
    {
      name: "Women's Salon & Spa",
      slug: "womens-salon-and-spa",
      imageUrl: "https://images.unsplash.com/photo-1595944024804-733665a112db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHx3b21lbiUyMHNhbG9ufGVufDB8fHx8MTc1NzIxODI0NXww&ixlib=rb-4.1.0&q=80&w=1080",
      hint: "woman salon",
      subServices: [
        { name: "Haircut & Styling", skill: "Salon" },
        { name: "Manicure & Pedicure", skill: "Salon" },
        { name: "Facials", skill: "Salon" },
        { name: "Waxing", skill: "Salon" },
      ],
    },
    {
      name: "Men's Salon & Massage",
      slug: "mens-salon-and-massage",
      imageUrl: "https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxM3x8YmFyYmVyfGVufDB8fHx8MTc1NzIxNTcwMXww&ixlib=rb-4.1.0&q=80&w=1080",
      hint: "barber",
      subServices: [
        { name: "Haircut & Styling", skill: "Salon" },
        { name: "Shave & Beard Trim", skill: "Salon" },
        { name: "Massage Therapy", skill: "Massage" },
      ],
    },
    {
      name: "AC & Appliance Repair",
      slug: "ac-appliance-repair",
      imageUrl: "https://images.unsplash.com/photo-1603114595741-e60bf9486e04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxhcHBsaWFuY2UlMjByZXBhaXJ8ZW58MHx8fHwxNzU3MjE4MTcxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      hint: "ac repair",
      subServices: [
        { name: "AC Service & Repair", skill: "AC Service & Repair" },
        { name: "Washing Machine Repair", skill: "Washing Machine Repair" },
        { name: "Refrigerator Repair", skill: "Refrigerator Repair" },
        { name: "Microwave Repair", skill: "Appliance Repair" },
        { name: "Geyser Repair", skill: "Appliance Repair" },
      ],
    },
    {
      name: "Cleaning & Pest Control",
      slug: "cleaning-pest-control",
      imageUrl: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjbGVhbmluZ3xlbnwwfHx8fDE3NTczNzY1MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      hint: "cleaning",
      subServices: [
        { name: "Full Home Cleaning", skill: "Home Cleaning" },
        { name: "Bathroom Deep Cleaning", skill: "Bathroom Cleaning" },
        { name: "Sofa & Carpet Cleaning", skill: "Sofa Cleaning" },
        { name: "Pest Control", skill: "Pest Control" },
      ],
    },
    {
      name: "Electrician, Plumber & Carpenter",
      slug: "electrician-plumber-carpenter",
      imageUrl: "https://images.unsplash.com/photo-1611021061285-16c871740efa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjYXJwZW50ZXJ8ZW58MHx8fHwxNzU3MTY2Nzc0fDA&ixlib=rb-4.1.0&q=80&w=1080",
      hint: "plumber",
      subServices: [
        { name: "Plumbing Services", skill: "Plumbing" },
        { name: "Electrical Services", skill: "Electrical Wiring" },
        { name: "Carpentry Services", skill: "Carpentry" },
      ],
    },
    {
      name: "Water Purifier",
      slug: "water-purifier",
      imageUrl: "https://images.unsplash.com/photo-1662460149789-5aebed905701?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMXx8d2F0ZXIlMjBwdXJpZmllciUyMG1hY2hpbmV8ZW58MHx8fHwxNzU3MjE5ODkwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      hint: "water purifier",
      subServices: [
        { name: "Water Purifier Repair", skill: "Appliance Repair" },
        { name: "New Installation", skill: "Appliance Repair" },
      ],
    },
    {
      name: "Painting & Waterproofing",
      slug: "painting-waterproofing",
      imageUrl: "https://images.unsplash.com/photo-1627669915725-d0c8a0002fce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxN3x8JTIwd2F0ZXJwcm9vZmluZyUyMHdvcmtlcnxlbnwwfHx8fDE3NTcyMTk3Mjl8MA&ixlibrb-4.1.0&q=80&w=1080",
      hint: "painting",
      subServices: [
        { name: "Interior & Exterior Painting", skill: "Painting" },
        { name: "Waterproofing Solutions", skill: "Waterproofing" },
      ],
    },
    {
      name: "Wall Makeover",
      slug: "wall-makeover",
      imageUrl: "https://images.unsplash.com/photo-1751732255007-509152a6ceadf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHx3YWxsJTIwbWFrZW92ZXIlMjB8ZW58MHx8fHwxNzU3MjE5OTc2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      hint: "wall makeover",
      subServices: [
        { name: "Wallpaper Installation", skill: "Carpentry" },
        { name: "Wall Paneling", skill: "Carpentry" },
        { name: "Decorative Painting", skill: "Painting" },
      ],
    },
  ];
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  -from './types';

export const serviceCategoriesData: ServiceCategory[] = [
    {
      name: "Women's Salon & Spa",
      slug: "womens-salon-and-spa",
      imageUrl: "https://images.unsplash.com/photo-1595944024804-733665a112db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHx3b21lbiUyMHNhbG9ufGVufDB8fHx8MTc1NzIxODI0NXww&ixlib=rb-4.1.0&q=80&w=1080",
      hint: "woman salon",
      subServices: [
        { name: "Haircut & Styling", skill: "Salon" },
        { name: "Manicure & Pedicure", skill: "Salon" },
        { name: "Facials", skill: "Salon" },
        { name: "Waxing", skill: "Salon" },
      ],
    },
    {
      name: "Men's Salon & Massage",
      slug: "mens-salon-and-massage",
      imageUrl: "https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxM3x8YmFyYmVyfGVufDB8fHx8MTc1NzIxNTcwMXww&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "barber",
      subServices: [
        { name: "Haircut & Styling", skill: "Salon" },
        { name: "Shave & Beard Trim", skill: "Salon" },
        { name: "Massage Therapy", skill: "Massage" },
      ],
    },
    {
      name: "AC & Appliance Repair",
      slug: "ac-appliance-repair",
      imageUrl: "https://images.unsplash.com/photo-1603114595741-e60bf9486e04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxhcHBsaWFuY2UlMjByZXBhaXJ8ZW58MHx8fHwxNzU3MjE4MTcxfDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "ac repair",
      subServices: [
        { name: "AC Service & Repair", skill: "AC Service & Repair" },
        { name: "Washing Machine Repair", skill: "Washing Machine Repair" },
        { name: "Refrigerator Repair", skill: "Refrigerator Repair" },
        { name: "Microwave Repair", skill: "Appliance Repair" },
        { name: "Geyser Repair", skill: "Appliance Repair" },
      ],
    },
    {
      name: "Cleaning & Pest Control",
      slug: "cleaning-pest-control",
      imageUrl: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjbGVhbmluZ3xlbnwwfHx8fDE3NTczNzY1MDZ8MA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "cleaning",
      subServices: [
        { name: "Full Home Cleaning", skill: "Home Cleaning" },
        { name: "Bathroom Deep Cleaning", skill: "Bathroom Cleaning" },
        { name: "Sofa & Carpet Cleaning", skill: "Sofa Cleaning" },
        { name: "Pest Control", skill: "Pest Control" },
      ],
    },
    {
      name: "Electrician, Plumber & Carpenter",
      slug: "electrician-plumber-carpenter",
      imageUrl: "https://images.unsplash.com/photo-1611021061285-16c871740efa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjYXJwZW50ZXJ8ZW58MHx8fHwxNzU3MTY2Nzc0fDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "plumber",
      subServices: [
        { name: "Plumbing Services", skill: "Plumbing" },
        { name: "Electrical Services", skill: "Electrical Wiring" },
        { name: "Carpentry Services", skill: "Carpentry" },
      ],
    },
    {
      name: "Water Purifier",
      slug: "water-purifier",
      imageUrl: "https://images.unsplash.com/photo-1662460149789-5aebed905701?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMXx8d2F0ZXIlMjBwdXJpZmllciUyMG1hY2hpbmV8ZW58MHx8fHwxNzU3MjE5ODkwfDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "water purifier",
      subServices: [
        { name: "Water Purifier Repair", skill: "Appliance Repair" },
        { name: "New Installation", skill: "Appliance Repair" },
      ],
    },
    {
      name: "Painting & Waterproofing",
      slug: "painting-waterproofing",
      imageUrl: "https://images.unsplash.com/photo-1627669915725-d0c8a0002fce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxN3x8JTIwd2F0ZXJwcm9vZmluZyUyMHdvcmtlcnxlbnwwfHx8fDE3NTcyMTk3Mjl8MA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "painting",
      subServices: [
        { name: "Interior & Exterior Painting", skill: "Painting" },
        { name: "Waterproofing Solutions", skill: "Waterproofing" },
      ],
    },
    {
      name: "Wall Makeover",
      slug: "wall-makeover",
      imageUrl: "https://images.unsplash.com/photo-1751732255007-509152a6ceadf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHx3YWxsJTIwbWFrZW92ZXIlMjB8ZW58MHx8fHwxNzU3MjE5OTc2fDA&ixlibrb-4.1.0&q=80&w=1080",
      hint: "wall makeover",
      subServices: [
        { name: "Wallpaper Installation", skill: "Carpentry" },
        { name: "Wall Paneling", skill: "Carpentry" },
        { name: "Decorative Painting", skill: "Painting" },
      ],
    },
  ];
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-....
-
-
-
-
-
-
-
-
-
-
-
-from './types';

export const serviceCategoriesData: ServiceCategory[] = [
    {
      name: "Women's Salon & Spa",
      slug: "womens-salon-and-spa",
      imageUrl: "https://images.unsplash.com/photo-1595944024804-733665a112db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHx3b21lbiUyMHNhbG9ufGVufDB8fHx8MTc1NzIxODI0NXww&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "woman salon",
      subServices: [
        { name: "Haircut & Styling", skill: "Salon" },
        { name: "Manicure & Pedicure", skill: "Salon" },
        { name: "Facials", skill: "Salon" },
        { name: "Waxing", skill: "Salon" },
      ],
    },
    {
      name: "Men's Salon & Massage",
      slug: "mens-salon-and-massage",
      imageUrl: "https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxM3x8YmFyYmVyfGVufDB8fHx8MTc1NzIxNTcwMXww&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "barber",
      subServices: [
        { name: "Haircut & Styling", skill: "Salon" },
        { name: "Shave & Beard Trim", skill: "Salon" },
        { name: "Massage Therapy", skill: "Massage" },
      ],
    },
    {
      name: "AC & Appliance Repair",
      slug: "ac-appliance-repair",
      imageUrl: "https://images.unsplash.com/photo-1603114595741-e60bf9486e04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxhcHBsaWFuY2UlMjByZXBhaXJ8ZW58MHx8fHwxNzU3MjE4MTcxfDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "ac repair",
      subServices: [
        { name: "AC Service & Repair", skill: "AC Service & Repair" },
        { name: "Washing Machine Repair", skill: "Washing Machine Repair" },
        { name: "Refrigerator Repair", skill: "Refrigerator Repair" },
        { name: "Microwave Repair", skill: "Appliance Repair" },
        { name: "Geyser Repair", skill: "Appliance Repair" },
      ],
    },
    {
      name: "Cleaning & Pest Control",
      slug: "cleaning-pest-control",
      imageUrl: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjbGVhbmluZ3xlbnwwfHx8fDE3NTczNzY1MDZ8MA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "cleaning",
      subServices: [
        { name: "Full Home Cleaning", skill: "Home Cleaning" },
        { name: "Bathroom Deep Cleaning", skill: "Bathroom Cleaning" },
        { name: "Sofa & Carpet Cleaning", skill: "Sofa Cleaning" },
        { name: "Pest Control", skill: "Pest Control" },
      ],
    },
    {
      name: "Electrician, Plumber & Carpenter",
      slug: "electrician-plumber-carpenter",
      imageUrl: "https://images.unsplash.com/photo-1611021061285-16c871740efa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjYXJwZW50ZXJ8ZW58MHx8fHwxNzU3MTY2Nzc0fDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "plumber",
      subServices: [
        { name: "Plumbing Services", skill: "Plumbing" },
        { name: "Electrical Services", skill: "Electrical Wiring" },
        { name: "Carpentry Services", skill: "Carpentry" },
      ],
    },
    {
      name: "Water Purifier",
      slug: "water-purifier",
      imageUrl: "https://images.unsplash.com/photo-1662460149789-5aebed905701?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMXx8d2F0ZXIlMjBwdXJpZmllciUyMG1hY2hpbmV8ZW58MHx8fHwxNzU3MjE5ODkwfDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "water purifier",
      subServices: [
        { name: "Water Purifier Repair", skill: "Appliance Repair" },
        { name: "New Installation", skill: "Appliance Repair" },
      ],
    },
    {
      name: "Painting & Waterproofing",
      slug: "painting-waterproofing",
      imageUrl: "https://images.unsplash.com/photo-1627669915725-d0c8a0002fce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxN3x8JTIwd2F0ZXJwcm9vZmluZyUyMHdvcmtlcnxlbnwwfHx8fDE3NTcyMTk3Mjl8MA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "painting",
      subServices: [
        { name: "Interior & Exterior Painting", skill: "Painting" },
        { name: "Waterproofing Solutions", skill: "Waterproofing" },
      ],
    },
    {
      name: "Wall Makeover",
      slug: "wall-makeover",
      imageUrl: "https://images.unsplash.com/photo-1751732255007-509152a6ceadf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHx3YWxsJTIwbWFrZW92ZXIlMjB8ZW58MHx8fHwxNzU3MjE5OTc2fDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "wall makeover",
      subServices: [
        { name: "Wallpaper Installation", skill: "Carpentry" },
        { name: "Wall Paneling", skill: "Carpentry" },
        { name: "Decorative Painting", skill: "Painting" },
      ],
    },
  ];
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
-....
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
from './types';

export const serviceCategoriesData: ServiceCategory[] = [
    {
      name: "Women's Salon & Spa",
      slug: "womens-salon-and-spa",
      imageUrl: "https://images.unsplash.com/photo-1595944024804-733665a112db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHx3b21lbiUyMHNhbG9ufGVufDB8fHx8MTc1NzIxODI0NXww&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "woman salon",
      subServices: [
        { name: "Haircut & Styling", skill: "Salon" },
        { name: "Manicure & Pedicure", skill: "Salon" },
        { name: "Facials", skill: "Salon" },
        { name: "Waxing", skill: "Salon" },
      ],
    },
    {
      name: "Men's Salon & Massage",
      slug: "mens-salon-and-massage",
      imageUrl: "https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxM3x8YmFyYmVyfGVufDB8fHx8MTc1NzIxNTcwMXww&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "barber",
      subServices: [
        { name: "Haircut & Styling", skill: "Salon" },
        { name: "Shave & Beard Trim", skill: "Salon" },
        { name: "Massage Therapy", skill: "Massage" },
      ],
    },
    {
      name: "AC & Appliance Repair",
      slug: "ac-appliance-repair",
      imageUrl: "https://images.unsplash.com/photo-1603114595741-e60bf9486e04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxhcHBsaWFuY2UlMjByZXBhaXJ8ZW58MHx8fHwxNzU3MjE4MTcxfDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "ac repair",
      subServices: [
        { name: "AC Service & Repair", skill: "AC Service & Repair" },
        { name: "Washing Machine Repair", skill: "Washing Machine Repair" },
        { name: "Refrigerator Repair", skill: "Refrigerator Repair" },
        { name: "Microwave Repair", skill: "Appliance Repair" },
        { name: "Geyser Repair", skill: "Appliance Repair" },
      ],
    },
    {
      name: "Cleaning & Pest Control",
      slug: "cleaning-pest-control",
      imageUrl: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjbGVhbmluZ3xlbnwwfHx8fDE3NTczNzY1MDZ8MA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "cleaning",
      subServices: [
        { name: "Full Home Cleaning", skill: "Home Cleaning" },
        { name: "Bathroom Deep Cleaning", skill: "Bathroom Cleaning" },
        { name: "Sofa & Carpet Cleaning", skill: "Sofa Cleaning" },
        { name: "Pest Control", skill: "Pest Control" },
      ],
    },
    {
      name: "Electrician, Plumber & Carpenter",
      slug: "electrician-plumber-carpenter",
      imageUrl: "https://images.unsplash.com/photo-1611021061285-16c871740efa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjYXJwZW50ZXJ8ZW58MHx8fHwxNzU3MTY2Nzc0fDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "plumber",
      subServices: [
        { name: "Plumbing Services", skill: "Plumbing" },
        { name: "Electrical Services", skill: "Electrical Wiring" },
        { name: "Carpentry Services", skill: "Carpentry" },
      ],
    },
    {
      name: "Water Purifier",
      slug: "water-purifier",
      imageUrl: "https://images.unsplash.com/photo-1662460149789-5aebed905701?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMXx8d2F0ZXIlMjBwdXJpZmllciUyMG1hY2hpbmV8ZW58MHx8fHwxNzU3MjE5ODkwfDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "water purifier",
      subServices: [
        { name: "Water Purifier Repair", skill: "Appliance Repair" },
        { name: "New Installation", skill: "Appliance Repair" },
      ],
    },
    {
      name: "Painting & Waterproofing",
      slug: "painting-waterproofing",
      imageUrl: "https://images.unsplash.com/photo-1627669915725-d0c8a0002fce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxN3x8JTIwd2F0ZXJwcm9vZmluZyUyMHdvcmtlcnxlbnwwfHx8fDE3NTcyMTk3Mjl8MA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "painting",
      subServices: [
        { name: "Interior & Exterior Painting", skill: "Painting" },
        { name: "Waterproofing Solutions", skill: "Waterproofing" },
      ],
    },
    {
      name: "Wall Makeover",
      slug: "wall-makeover",
      imageUrl: "https://images.unsplash.com/photo-1751732255007-509152a6ceadf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHx3YWxsJTIwbWFrZW92ZXIlMjB8ZW58MHx8fHwxNzU3MjE5OTc2fDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "wall makeover",
      subServices: [
        { name: "Wallpaper Installation", skill: "Carpentry" },
        { name: "Wall Paneling", skill: "Carpentry" },
        { name: "Decorative Painting", skill: "Painting" },
      ],
    },
  ];
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-...
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-from './types';

export const serviceCategoriesData: ServiceCategory[] = [
    {
      name: "Women's Salon & Spa",
      slug: "womens-salon-and-spa",
      imageUrl: "https://images.unsplash.com/photo-1595944024804-733665a112db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHx3b21lbiUyMHNhbG9ufGVufDB8fHx8MTc1NzIxODI0NXww&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "woman salon",
      subServices: [
        { name: "Haircut & Styling", skill: "Salon" },
        { name: "Manicure & Pedicure", skill: "Salon" },
        { name: "Facials", skill: "Salon" },
        { name: "Waxing", skill: "Salon" },
      ],
    },
    {
      name: "Men's Salon & Massage",
      slug: "mens-salon-and-massage",
      imageUrl: "https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxM3x8YmFyYmVyfGVufDB8fHx8MTc1NzIxNTcwMXww&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "barber",
      subServices: [
        { name: "Haircut & Styling", skill: "Salon" },
        { name: "Shave & Beard Trim", skill: "Salon" },
        { name: "Massage Therapy", skill: "Massage" },
      ],
    },
    {
      name: "AC & Appliance Repair",
      slug: "ac-appliance-repair",
      imageUrl: "https://images.unsplash.com/photo-1603114595741-e60bf9486e04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxhcHBsaWFuY2UlMjByZXBhaXJ8ZW58MHx8fHwxNzU3MjE4MTcxfDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "ac repair",
      subServices: [
        { name: "AC Service & Repair", skill: "AC Service & Repair" },
        { name: "Washing Machine Repair", skill: "Washing Machine Repair" },
        { name: "Refrigerator Repair", skill: "Refrigerator Repair" },
        { name: "Microwave Repair", skill: "Appliance Repair" },
        { name: "Geyser Repair", skill: "Appliance Repair" },
      ],
    },
    {
      name: "Cleaning & Pest Control",
      slug: "cleaning-pest-control",
      imageUrl: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjbGVhbmluZ3xlbnwwfHx8fDE3NTczNzY1MDZ8MA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "cleaning",
      subServices: [
        { name: "Full Home Cleaning", skill: "Home Cleaning" },
        { name: "Bathroom Deep Cleaning", skill: "Bathroom Cleaning" },
        { name: "Sofa & Carpet Cleaning", skill: "Sofa Cleaning" },
        { name: "Pest Control", skill: "Pest Control" },
      ],
    },
    {
      name: "Electrician, Plumber & Carpenter",
      slug: "electrician-plumber-carpenter",
      imageUrl: "https://images.unsplash.com/photo-1611021061285-16c871740efa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjYXJwZW50ZXJ8ZW58MHx8fHwxNzU3MTY2Nzc0fDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "plumber",
      subServices: [
        { name: "Plumbing Services", skill: "Plumbing" },
        { name: "Electrical Services", skill: "Electrical Wiring" },
        { name: "Carpentry Services", skill: "Carpentry" },
      ],
    },
    {
      name: "Water Purifier",
      slug: "water-purifier",
      imageUrl: "https://images.unsplash.com/photo-1662460149789-5aebed905701?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMXx8d2F0ZXIlMjBwdXJpZmllciUyMG1hY2hpbmV8ZW58MHx8fHwxNzU3MjE5ODkwfDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "water purifier",
      subServices: [
        { name: "Water Purifier Repair", skill: "Appliance Repair" },
        { name: "New Installation", skill: "Appliance Repair" },
      ],
    },
    {
      name: "Painting & Waterproofing",
      slug: "painting-waterproofing",
      imageUrl: "https://images.unsplash.com/photo-1627669915725-d0c8a0002fce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxN3x8JTIwd2F0ZXJwcm9vZmluZyUyMHdvcmtlcnxlbnwwfHx8fDE3NTcyMTk3Mjl8MA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "painting",
      subServices: [
        { name: "Interior & Exterior Painting", skill: "Painting" },
        { name: "Waterproofing Solutions", skill: "Waterproofing" },
      ],
    },
    {
      name: "Wall Makeover",
      slug: "wall-makeover",
      imageUrl: "https://images.unsplash.com/photo-1751732255007-509152a6ceadf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHx3YWxsJTIwbWFrZW92ZXIlMjB8ZW58MHx8fHwxNzU3MjE5OTc2fDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "wall makeover",
      subServices: [
        { name: "Wallpaper Installation", skill: "Carpentry" },
        { name: "Wall Paneling", skill: "Carpentry" },
        { name: "Decorative Painting", skill: "Painting" },
      ],
    },
  ];
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
from './types';

export const serviceCategoriesData: ServiceCategory[] = [
    {
      name: "Women's Salon & Spa",
      slug: "womens-salon-and-spa",
      imageUrl: "https://images.unsplash.com/photo-1595944024804-733665a112db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHx3b21lbiUyMHNhbG9ufGVufDB8fHx8MTc1NzIxODI0NXww&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "woman salon",
      subServices: [
        { name: "Haircut & Styling", skill: "Salon" },
        { name: "Manicure & Pedicure", skill: "Salon" },
        { name: "Facials", skill: "Salon" },
        { name: "Waxing", skill: "Salon" },
      ],
    },
    {
      name: "Men's Salon & Massage",
      slug: "mens-salon-and-massage",
      imageUrl: "https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxM3x8YmFyYmVyfGVufDB8fHx8MTc1NzIxNTcwMXww&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "barber",
      subServices: [
        { name: "Haircut & Styling", skill: "Salon" },
        { name: "Shave & Beard Trim", skill: "Salon" },
        { name: "Massage Therapy", skill: "Massage" },
      ],
    },
    {
      name: "AC & Appliance Repair",
      slug: "ac-appliance-repair",
      imageUrl: "https://images.unsplash.com/photo-1603114595741-e60bf9486e04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxhcHBsaWFuY2UlMjByZXBhaXJ8ZW58MHx8fHwxNzU3MjE4MTcxfDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "ac repair",
      subServices: [
        { name: "AC Service & Repair", skill: "AC Service & Repair" },
        { name: "Washing Machine Repair", skill: "Washing Machine Repair" },
        { name: "Refrigerator Repair", skill: "Refrigerator Repair" },
        { name: "Microwave Repair", skill: "Appliance Repair" },
        { name: "Geyser Repair", skill: "Appliance Repair" },
      ],
    },
    {
      name: "Cleaning & Pest Control",
      slug: "cleaning-pest-control",
      imageUrl: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjbGVhbmluZ3xlbnwwfHx8fDE3NTczNzY1MDZ8MA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "cleaning",
      subServices: [
        { name: "Full Home Cleaning", skill: "Home Cleaning" },
        { name: "Bathroom Deep Cleaning", skill: "Bathroom Cleaning" },
        { name: "Sofa & Carpet Cleaning", skill: "Sofa Cleaning" },
        { name: "Pest Control", skill: "Pest Control" },
      ],
    },
    {
      name: "Electrician, Plumber & Carpenter",
      slug: "electrician-plumber-carpenter",
      imageUrl: "https://images.unsplash.com/photo-1611021061285-16c871740efa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjYXJwZW50ZXJ8ZW58MHx8fHwxNzU3MTY2Nzc0fDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "plumber",
      subServices: [
        { name: "Plumbing Services", skill: "Plumbing" },
        { name: "Electrical Services", skill: "Electrical Wiring" },
        { name: "Carpentry Services", skill: "Carpentry" },
      ],
    },
    {
      name: "Water Purifier",
      slug: "water-purifier",
      imageUrl: "https://images.unsplash.com/photo-1662460149789-5aebed905701?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMXx8d2F0ZXIlMjBwdXJpZmllciUyMG1hY2hpbmV8ZW58MHx8fHwxNzU3MjE5ODkwfDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "water purifier",
      subServices: [
        { name: "Water Purifier Repair", skill: "Appliance Repair" },
        { name: "New Installation", skill: "Appliance Repair" },
      ],
    },
    {
      name: "Painting & Waterproofing",
      slug: "painting-waterproofing",
      imageUrl: "https://images.unsplash.com/photo-1627669915725-d0c8a0002fce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxN3x8JTIwd2F0ZXJwcm9vZmluZyUyMHdvcmtlcnxlbnwwfHx8fDE3NTcyMTk3Mjl8MA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "painting",
      subServices: [
        { name: "Interior & Exterior Painting", skill: "Painting" },
        { name: "Waterproofing Solutions", skill: "Waterproofing" },
      ],
    },
    {
      name: "Wall Makeover",
      slug: "wall-makeover",
      imageUrl: "https://images.unsplash.com/photo-1751732255007-509152a6ceadf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHx3YWxsJTIwbWFrZW92ZXIlMjB8ZW58MHx8fHwxNzU3MjE5OTc2fDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "wall makeover",
      subServices: [
        { name: "Wallpaper Installation", skill: "Carpentry" },
        { name: "Wall Paneling", skill: "Carpentry" },
        { name: "Decorative Painting", skill: "Painting" },
      ],
    },
  ];
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-from './types';

export const serviceCategoriesData: ServiceCategory[] = [
    {
      name: "Women's Salon & Spa",
      slug: "womens-salon-and-spa",
      imageUrl: "https://images.unsplash.com/photo-1595944024804-733665a112db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHx3b21lbiUyMHNhbG9ufGVufDB8fHx8MTc1NzIxODI0NXww&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "woman salon",
      subServices: [
        { name: "Haircut & Styling", skill: "Salon" },
        { name: "Manicure & Pedicure", skill: "Salon" },
        { name: "Facials", skill: "Salon" },
        { name: "Waxing", skill: "Salon" },
      ],
    },
    {
      name: "Men's Salon & Massage",
      slug: "mens-salon-and-massage",
      imageUrl: "https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxM3x8YmFyYmVyfGVufDB8fHx8MTc1NzIxNTcwMXww&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "barber",
      subServices: [
        { name: "Haircut & Styling", skill: "Salon" },
        { name: "Shave & Beard Trim", skill: "Salon" },
        { name: "Massage Therapy", skill: "Massage" },
      ],
    },
    {
      name: "AC & Appliance Repair",
      slug: "ac-appliance-repair",
      imageUrl: "https://images.unsplash.com/photo-1603114595741-e60bf9486e04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxhcHBsaWFuY2UlMjByZXBhaXJ8ZW58MHx8fHwxNzU3MjE4MTcxfDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "ac repair",
      subServices: [
        { name: "AC Service & Repair", skill: "AC Service & Repair" },
        { name: "Washing Machine Repair", skill: "Washing Machine Repair" },
        { name: "Refrigerator Repair", skill: "Refrigerator Repair" },
        { name: "Microwave Repair", skill: "Appliance Repair" },
        { name: "Geyser Repair", skill: "Appliance Repair" },
      ],
    },
    {
      name: "Cleaning & Pest Control",
      slug: "cleaning-pest-control",
      imageUrl: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjbGVhbmluZ3xlbnwwfHx8fDE3NTczNzY1MDZ8MA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "cleaning",
      subServices: [
        { name: "Full Home Cleaning", skill: "Home Cleaning" },
        { name: "Bathroom Deep Cleaning", skill: "Bathroom Cleaning" },
        { name: "Sofa & Carpet Cleaning", skill: "Sofa Cleaning" },
        { name: "Pest Control", skill: "Pest Control" },
      ],
    },
    {
      name: "Electrician, Plumber & Carpenter",
      slug: "electrician-plumber-carpenter",
      imageUrl: "https://images.unsplash.com/photo-1611021061285-16c871740efa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjYXJwZW50ZXJ8ZW58MHx8fHwxNzU3MTY2Nzc0fDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "plumber",
      subServices: [
        { name: "Plumbing Services", skill: "Plumbing" },
        { name: "Electrical Services", skill: "Electrical Wiring" },
        { name: "Carpentry Services", skill: "Carpentry" },
      ],
    },
    {
      name: "Water Purifier",
      slug: "water-purifier",
      imageUrl: "https://images.unsplash.com/photo-1662460149789-5aebed905701?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMXx8d2F0ZXIlMjBwdXJpZmllciUyMG1hY2hpbmV8ZW58MHx8fHwxNzU3MjE5ODkwfDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "water purifier",
      subServices: [
        { name: "Water Purifier Repair", skill: "Appliance Repair" },
        { name: "New Installation", skill: "Appliance Repair" },
      ],
    },
    {
      name: "Painting & Waterproofing",
      slug: "painting-waterproofing",
      imageUrl: "https://images.unsplash.com/photo-1627669915725-d0c8a0002fce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxN3x8JTIwd2F0ZXJwcm9vZmluZyUyMHdvcmtlcnxlbnwwfHx8fDE3NTcyMTk3Mjl8MA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "painting",
      subServices: [
        { name: "Interior & Exterior Painting", skill: "Painting" },
        { name: "Waterproofing Solutions", skill: "Waterproofing" },
      ],
    },
    {
      name: "Wall Makeover",
      slug: "wall-makeover",
      imageUrl: "https://images.unsplash.com/photo-1751732255007-509152a6ceadf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHx3YWxsJTIwbWFrZW92ZXIlMjB8ZW58MHx8fHwxNzU3MjE5OTc2fDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "wall makeover",
      subServices: [
        { name: "Wallpaper Installation", skill: "Carpentry" },
        { name: "Wall Paneling", skill: "Carpentry" },
        { name: "Decorative Painting", skill: "Painting" },
      ],
    },
  ];
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
from './types';

export const serviceCategoriesData: ServiceCategory[] = [
    {
      name: "Women's Salon & Spa",
      slug: "womens-salon-and-spa",
      imageUrl: "https://images.unsplash.com/photo-1595944024804-733665a112db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHx3b21lbiUyMHNhbG9ufGVufDB8fHx8MTc1NzIxODI0NXww&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "woman salon",
      subServices: [
        { name: "Haircut & Styling", skill: "Salon" },
        { name: "Manicure & Pedicure", skill: "Salon" },
        { name: "Facials", skill: "Salon" },
        { name: "Waxing", skill: "Salon" },
      ],
    },
    {
      name: "Men's Salon & Massage",
      slug: "mens-salon-and-massage",
      imageUrl: "https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxM3x8YmFyYmVyfGVufDB8fHx8MTc1NzIxNTcwMXww&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "barber",
      subServices: [
        { name: "Haircut & Styling", skill: "Salon" },
        { name: "Shave & Beard Trim", skill: "Salon" },
        { name: "Massage Therapy", skill: "Massage" },
      ],
    },
    {
      name: "AC & Appliance Repair",
      slug: "ac-appliance-repair",
      imageUrl: "https://images.unsplash.com/photo-1603114595741-e60bf9486e04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxhcHBsaWFuY2UlMjByZXBhaXJ8ZW58MHx8fHwxNzU3MjE4MTcxfDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "ac repair",
      subServices: [
        { name: "AC Service & Repair", skill: "AC Service & Repair" },
        { name: "Washing Machine Repair", skill: "Washing Machine Repair" },
        { name: "Refrigerator Repair", skill: "Refrigerator Repair" },
        { name: "Microwave Repair", skill: "Appliance Repair" },
        { name: "Geyser Repair", skill: "Appliance Repair" },
      ],
    },
    {
      name: "Cleaning & Pest Control",
      slug: "cleaning-pest-control",
      imageUrl: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjbGVhbmluZ3xlbnwwfHx8fDE3NTczNzY1MDZ8MA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "cleaning",
      subServices: [
        { name: "Full Home Cleaning", skill: "Home Cleaning" },
        { name: "Bathroom Deep Cleaning", skill: "Bathroom Cleaning" },
        { name: "Sofa & Carpet Cleaning", skill: "Sofa Cleaning" },
        { name: "Pest Control", skill: "Pest Control" },
      ],
    },
    {
      name: "Electrician, Plumber & Carpenter",
      slug: "electrician-plumber-carpenter",
      imageUrl: "https://images.unsplash.com/photo-1611021061285-16c871740efa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjYXJwZW50ZXJ8ZW58MHx8fHwxNzU3MTY2Nzc0fDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "plumber",
      subServices: [
        { name: "Plumbing Services", skill: "Plumbing" },
        { name: "Electrical Services", skill: "Electrical Wiring" },
        { name: "Carpentry Services", skill: "Carpentry" },
      ],
    },
    {
      name: "Water Purifier",
      slug: "water-purifier",
      imageUrl: "https://images.unsplash.com/photo-1662460149789-5aebed905701?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMXx8d2F0ZXIlMjBwdXJpZmllciUyMG1hY2hpbmV8ZW58MHx8fHwxNzU3MjE5ODkwfDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "water purifier",
      subServices: [
        { name: "Water Purifier Repair", skill: "Appliance Repair" },
        { name: "New Installation", skill: "Appliance Repair" },
      ],
    },
    {
      name: "Painting & Waterproofing",
      slug: "painting-waterproofing",
      imageUrl: "https://images.unsplash.com/photo-1627669915725-d0c8a0002fce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxN3x8JTIwd2F0ZXJwcm9vZmluZyUyMHdvcmtlcnxlbnwwfHx8fDE3NTcyMTk3Mjl8MA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "painting",
      subServices: [
        { name: "Interior & Exterior Painting", skill: "Painting" },
        { name: "Waterproofing Solutions", skill: "Waterproofing" },
      ],
    },
    {
      name: "Wall Makeover",
      slug: "wall-makeover",
      imageUrl: "https://images.unsplash.com/photo-1751732255007-509152a6ceadf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHx3YWxsJTIwbWFrZW92ZXIlMjB8ZW58MHx8fHwxNzU3MjE5OTc2fDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "wall makeover",
      subServices: [
        { name: "Wallpaper Installation", skill: "Carpentry" },
        { name: "Wall Paneling", skill: "Carpentry" },
        { name: "Decorative Painting", skill: "Painting" },
      ],
    },
  ];
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  -from './types';

export const serviceCategoriesData: ServiceCategory[] = [
    {
      name: "Women's Salon & Spa",
      slug: "womens-salon-and-spa",
      imageUrl: "https://images.unsplash.com/photo-1595944024804-733665a112db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHx3b21lbiUyMHNhbG9ufGVufDB8fHx8MTc1NzIxODI0NXww&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "woman salon",
      subServices: [
        { name: "Haircut & Styling", skill: "Salon" },
        { name: "Manicure & Pedicure", skill: "Salon" },
        { name: "Facials", skill: "Salon" },
        { name: "Waxing", skill: "Salon" },
      ],
    },
    {
      name: "Men's Salon & Massage",
      slug: "mens-salon-and-massage",
      imageUrl: "https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxM3x8YmFyYmVyfGVufDB8fHx8MTc1NzIxNTcwMXww&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "barber",
      subServices: [
        { name: "Haircut & Styling", skill: "Salon" },
        { name: "Shave & Beard Trim", skill: "Salon" },
        { name: "Massage Therapy", skill: "Massage" },
      ],
    },
    {
      name: "AC & Appliance Repair",
      slug: "ac-appliance-repair",
      imageUrl: "https://images.unsplash.com/photo-1603114595741-e60bf9486e04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxhcHBsaWFuY2UlMjByZXBhaXJ8ZW58MHx8fHwxNzU3MjE4MTcxfDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "ac repair",
      subServices: [
        { name: "AC Service & Repair", skill: "AC Service & Repair" },
        { name: "Washing Machine Repair", skill: "Washing Machine Repair" },
        { name: "Refrigerator Repair", skill: "Refrigerator Repair" },
        { name: "Microwave Repair", skill: "Appliance Repair" },
        { name: "Geyser Repair", skill: "Appliance Repair" },
      ],
    },
    {
      name: "Cleaning & Pest Control",
      slug: "cleaning-pest-control",
      imageUrl: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjbGVhbmluZ3xlbnwwfHx8fDE3NTczNzY1MDZ8MA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "cleaning",
      subServices: [
        { name: "Full Home Cleaning", skill: "Home Cleaning" },
        { name: "Bathroom Deep Cleaning", skill: "Bathroom Cleaning" },
        { name: "Sofa & Carpet Cleaning", skill: "Sofa Cleaning" },
        { name: "Pest Control", skill: "Pest Control" },
      ],
    },
    {
      name: "Electrician, Plumber & Carpenter",
      slug: "electrician-plumber-carpenter",
      imageUrl: "https://images.unsplash.com/photo-1611021061285-16c871740efa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjYXJwZW50ZXJ8ZW58MHx8fHwxNzU3MTY2Nzc0fDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "plumber",
      subServices: [
        { name: "Plumbing Services", skill: "Plumbing" },
        { name: "Electrical Services", skill: "Electrical Wiring" },
        { name: "Carpentry Services", skill: "Carpentry" },
      ],
    },
    {
      name: "Water Purifier",
      slug: "water-purifier",
      imageUrl: "https://images.unsplash.com/photo-1662460149789-5aebed905701?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMXx8d2F0ZXIlMjBwdXJpZmllciUyMG1hY2hpbmV8ZW58MHx8fHwxNzU3MjE5ODkwfDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "water purifier",
      subServices: [
        { name: "Water Purifier Repair", skill: "Appliance Repair" },
        { name: "New Installation", skill: "Appliance Repair" },
      ],
    },
    {
      name: "Painting & Waterproofing",
      slug: "painting-waterproofing",
      imageUrl: "https://images.unsplash.com/photo-1627669915725-d0c8a0002fce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxN3x8JTIwd2F0ZXJwcm9vZmluZyUyMHdvcmtlcnxlbnwwfHx8fDE3NTcyMTk3Mjl8MA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "painting",
      subServices: [
        { name: "Interior & Exterior Painting", skill: "Painting" },
        { name: "Waterproofing Solutions", skill: "Waterproofing" },
      ],
    },
    {
      name: "Wall Makeover",
      slug: "wall-makeover",
      imageUrl: "https://images.unsplash.com/photo-1751732255007-509152a6ceadf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHx3YWxsJTIwbWFrZW92ZXIlMjB8ZW58MHx8fHwxNzU3MjE5OTc2fDA&ixlib-rb-4.1.0&q=80&w=1080",
      hint: "wall makeover",
      subServices: [
        { name: "Wallpaper Installation", skill: "Carpentry" },
        { name: "Wall Paneling", skill: "Carpentry" },
        { name: "Decorative Painting", skill: "Painting" },
      ],
    },
  ];
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  