import { User, TaskSubmission, Lesson, Post, EcoTask, Badge, Announcement } from '../contexts/DataContext';

export const PREMIUM_BADGES: (Omit<Badge, 'level'> & { description: string })[] = [
  { name: 'Tree Planter', description: 'Plant your first sapling.', icon: 'text-green-dark' },
  { name: 'Compost Champion', description: 'Build a DIY compost bin.', icon: 'text-brown-dark' },
  { name: 'Plastic-Free Pioneer', description: 'Go a full day without single-use plastic.', icon: 'text-brown-dark' },
  { name: 'Avian Architect', description: 'Build a DIY bird feeder.', icon: 'text-brown-dark' },
  { name: 'Recycling Hero', description: 'Complete your first recycling quiz.', icon: 'text-blue-dark' },
  { name: 'Water Warrior', description: 'Pledge to save water.', icon: 'text-blue-dark' },
  { name: 'Energy Expert', description: 'Ace the energy conservation quiz.', icon: 'text-blue-light' },
  { name: 'Community Cleaner', description: 'Participate in a community clean-up.', icon: 'text-green-dark' },
  { name: 'Fashion Forward', description: 'Learn about sustainable fashion.', icon: 'text-brown-dark' },
  { name: 'Green Club Founder', description: 'Take the initiative to start an eco-club.', icon: 'text-green-dark' },
  { name: 'Climate Diplomat', description: 'Master advanced climate policy.', icon: 'text-blue-dark' },
  { name: 'Green Thumb', description: 'Start your own vegetable patch.', icon: 'text-green-dark' },
  { name: 'Eco-Innovator', description: 'Create a project from recycled materials.', icon: 'text-blue-dark' },
  { name: 'Wildlife Guardian', description: 'Create a safe space for local wildlife.', icon: 'text-brown-dark' },
  { name: 'Localvore', description: 'Source and cook a meal with local ingredients.', icon: 'text-brown-dark' },
];

// --- NEW REWARDS DATA ---
export interface Reward {
    id: number;
    title: string;
    description: string;
    points: number;
    type: 'badge' | 'coupon' | 'certificate';
    icon: 'BadgeIcon' | 'TicketIcon' | 'DocumentTextIcon';
}

export const SEED_REWARDS: Reward[] = [
    {
        id: 1,
        title: 'Digital "Eco-Warrior" Badge',
        description: 'Show off your commitment with this exclusive badge on your profile.',
        points: 250,
        type: 'badge',
        icon: 'BadgeIcon'
    },
    {
        id: 2,
        title: 'Certificate of Achievement',
        description: 'A personalized, printable certificate recognizing your efforts.',
        points: 500,
        type: 'certificate',
        icon: 'DocumentTextIcon'
    },
    {
        id: 3,
        title: '10% Off at "GreenLeaf" Store',
        description: 'Get a discount coupon for our partner eco-friendly products store.',
        points: 750,
        type: 'coupon',
        icon: 'TicketIcon'
    },
    {
        id: 4,
        title: 'Digital "Planet Protector" Badge',
        description: 'A high-tier badge for dedicated members making a big impact.',
        points: 1000,
        type: 'badge',
        icon: 'BadgeIcon'
    },
    {
        id: 5,
        title: 'Advanced Certificate of Distinction',
        description: 'A premium certificate for students who have shown exceptional dedication.',
        points: 1500,
        type: 'certificate',
        icon: 'DocumentTextIcon'
    },
    {
        id: 6,
        title: '25% Off at "Sustainably Yours"',
        description: 'A valuable coupon for a leading sustainable fashion brand.',
        points: 2000,
        type: 'coupon',
        icon: 'TicketIcon'
    }
];


export const SEED_USERS: User[] = [];
export const SEED_TASK_SUBMISSIONS: TaskSubmission[] = [];
export const SEED_POSTS: Post[] = [];
export const SEED_ANNOUNCEMENTS: Announcement[] = [];

export const SEED_ECO_TASKS: EcoTask[] = [
    {
        id: 1,
        title: 'Plant a Sapling',
        description: 'Plant a tree in your community and upload a photo as proof. Every tree helps combat climate change!',
        requiredLevel: 1,
        points: 25,
        type: 'upload',
        badgeAwarded: 'Tree Planter',
        impactType: 'trees',
        impactValue: 1,
    },
    {
        id: 2,
        title: 'Waste Sorting Challenge',
        description: 'Properly sort the items into the correct bins. Good waste management is key to recycling effectively.',
        requiredLevel: 1,
        points: 15,
        type: 'quiz',
        badgeAwarded: 'Recycling Hero',
        impactType: 'waste',
        impactValue: 0.5,
        quiz: [
            {
                question: 'Which bin does this plastic bottle go in?',
                imageUrl: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=600',
                options: ['Organic Waste', 'Recyclable', 'Landfill'],
                correctAnswer: 'Recyclable'
            },
            {
                question: 'What about these apple cores?',
                imageUrl: 'https://images.unsplash.com/photo-1584326529332-211f4d99c3de?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=600',
                options: ['Organic Waste', 'Recyclable', 'Landfill'],
                correctAnswer: 'Organic Waste'
            }
        ]
    },
    {
        id: 3,
        title: 'Water Saver Pledge',
        description: 'Commit to saving water by taking shorter showers and turning off the tap while brushing. A pledge is a powerful first step.',
        requiredLevel: 1,
        points: 10,
        type: 'quiz', // Using quiz type for a simple button click
        badgeAwarded: 'Water Warrior',
        impactType: 'water',
        impactValue: 10,
        quiz: [
             {
                question: 'I pledge to consciously save water in my daily activities.',
                options: ['I Agree'],
                correctAnswer: 'I Agree'
            }
        ]
    },
    {
        id: 4,
        title: 'Energy Conservation Quiz',
        description: 'Test your knowledge on how to save energy at home. Small changes can make a big difference.',
        requiredLevel: 1,
        points: 15,
        type: 'quiz',
        badgeAwarded: 'Energy Expert',
        impactType: 'energy',
        impactValue: 1,
        quiz: [
            {
                question: 'Which of these actions saves the most energy?',
                options: ['Unplugging chargers when not in use', 'Switching to LED bulbs', 'Using a smart thermostat'],
                correctAnswer: 'Using a smart thermostat'
            },
            {
                question: 'What does "vampire power" refer to?',
                options: ['Energy used by bats', 'Electricity consumed by electronics when they are off or in standby mode', 'Power from solar panels at night'],
                correctAnswer: 'Electricity consumed by electronics when they are off or in standby mode'
            }
        ]
    },
    {
        id: 5,
        title: 'Build a DIY Compost Bin',
        description: 'Create a compost bin from household materials to turn food scraps into valuable fertilizer. Upload a photo of your creation!',
        requiredLevel: 1,
        points: 25,
        type: 'upload',
        badgeAwarded: 'Compost Champion',
        impactType: 'waste',
        impactValue: 2,
    },
    {
        id: 6,
        title: 'Document a "No Plastic" Day',
        description: 'Go a full day without using any single-use plastic. Upload a photo collage of your plastic-free alternatives (e.g., reusable bottle, cloth bag).',
        requiredLevel: 1,
        points: 30,
        type: 'upload',
        badgeAwarded: 'Plastic-Free Pioneer',
        impactType: 'waste',
        impactValue: 0.2,
    },
    {
        id: 7,
        title: 'Build a DIY Bird Feeder',
        description: 'Create a bird feeder from recycled materials like plastic bottles or cartons. Upload a photo of your bird feeder in action!',
        requiredLevel: 2,
        points: 20,
        type: 'upload',
        badgeAwarded: 'Avian Architect',
        impactType: 'community',
        impactValue: 1,
    },
    {
        id: 8,
        title: 'Reduce Plastic Usage Challenge',
        description: 'For one week, consciously avoid single-use plastics. Answer the questions about your experience.',
        requiredLevel: 2,
        points: 20,
        type: 'quiz',
        impactType: 'waste',
        impactValue: 1,
        quiz: [
            {
                question: 'Which of these is a good alternative to a plastic straw?',
                options: ['Metal straw', 'Paper straw', 'Bamboo straw', 'All of the above'],
                correctAnswer: 'All of the above'
            },
            {
                question: 'I pledge to try and use reusable bags for shopping.',
                options: ['I Pledge!'],
                correctAnswer: 'I Pledge!'
            }
        ]
    },
    {
        id: 9,
        title: 'Community Clean-up Drive',
        description: 'Organize or participate in a clean-up drive in your local park, beach, or neighborhood. Upload a photo of the collected waste.',
        requiredLevel: 3,
        points: 50,
        type: 'upload',
        badgeAwarded: 'Community Cleaner',
        impactType: 'community',
        impactValue: 5,
    },
    {
        id: 10,
        title: 'Sustainable Fashion Quiz',
        description: 'Learn about the impact of fast fashion and how to make more sustainable choices.',
        requiredLevel: 3,
        points: 25,
        type: 'quiz',
        badgeAwarded: 'Fashion Forward',
        quiz: [
            {
                question: 'What is "thrifting"?',
                options: ['A type of fabric', 'Buying second-hand clothing', 'A fast fashion brand'],
                correctAnswer: 'Buying second-hand clothing'
            },
            {
                question: 'Which material is more sustainable than conventional cotton?',
                options: ['Organic cotton', 'Hemp', 'Recycled polyester', 'All of the above'],
                correctAnswer: 'All of the above'
            }
        ]
    },
    {
        id: 11,
        title: 'Start a Green Club',
        description: 'Start an eco-club in your school or community. Upload a picture of your first meeting or activity poster.',
        requiredLevel: 4,
        points: 100,
        type: 'upload',
        badgeAwarded: 'Green Club Founder',
        impactType: 'community',
        impactValue: 10,
    },
    {
        id: 12,
        title: 'Advanced Climate Policy',
        description: 'Test your knowledge on global agreements and policies related to climate change.',
        requiredLevel: 4,
        points: 40,
        type: 'quiz',
        badgeAwarded: 'Climate Diplomat',
        quiz: [
            {
                question: 'The Paris Agreement aims to limit global warming to well below what temperature compared to pre-industrial levels?',
                options: ['1 degree Celsius', '2 degrees Celsius', '3 degrees Celsius'],
                correctAnswer: '2 degrees Celsius'
            }
        ]
    },
    {
        id: 13,
        title: 'Start a Vegetable Patch',
        description: 'Grow your own food! Start a small vegetable patch in your garden or in pots. Upload a photo of your patch.',
        requiredLevel: 4,
        points: 60,
        type: 'upload',
        badgeAwarded: 'Green Thumb',
        impactType: 'community',
        impactValue: 2,
    },
    {
        id: 14,
        title: 'Upcycled Art Project',
        description: 'Turn trash into treasure! Create a piece of art or a useful item from recycled materials. Upload a photo of your creation.',
        requiredLevel: 4,
        points: 50,
        type: 'upload',
        badgeAwarded: 'Eco-Innovator',
        impactType: 'waste',
        impactValue: 1,
    },
    {
        id: 15,
        title: 'Create a Wildlife Corner',
        description: 'Help local wildlife by creating a safe space in your garden. This could be a small pond, a log pile, or a wildflower patch. Upload a photo.',
        requiredLevel: 5,
        points: 80,
        type: 'upload',
        badgeAwarded: 'Wildlife Guardian',
        impactType: 'community',
        impactValue: 5,
    },
    {
        id: 16,
        title: 'Cook a Local Meal',
        description: 'Support local farmers and reduce food miles by cooking a meal using only locally sourced ingredients. Upload a photo of your dish and list the ingredients.',
        requiredLevel: 5,
        points: 70,
        type: 'upload',
        badgeAwarded: 'Localvore',
        impactType: 'community',
        impactValue: 2,
    }
];


export const SEED_LESSONS: Lesson[] = [
    // --- Category: Combating Climate Change ---
    {
        id: 1, 
        title: 'What Is Climate Change?', 
        category: 'Combating Climate Change',
        description: 'Understand the fundamentals of climate change, its causes, and its global impact in this introductory lesson by National Geographic.',
        youtubeVideoId: 'G4H1N_yXBiA',
        duration: 3, 
        quiz: [
            { question: 'What is the primary driver of current climate change?', options: ['Volcanic eruptions', 'Human activities', 'Solar flares'], correctAnswer: 'Human activities' },
            { question: 'The "greenhouse effect" is when certain gases in the atmosphere trap what?', options: ['Water', 'Heat', 'Light'], correctAnswer: 'Heat' },
        ]
    },
    {
        id: 6,
        title: 'Greenhouse Gases Explained',
        category: 'Combating Climate Change',
        description: 'A clear, simple explanation of what greenhouse gases are and how they affect the planet.',
        youtubeVideoId: '3E3-l4J6NPA',
        duration: 3,
        quiz: [{ question: 'Which is a major greenhouse gas?', options: ['Oxygen', 'Carbon Dioxide', 'Nitrogen'], correctAnswer: 'Carbon Dioxide' }]
    },
     {
        id: 7,
        title: 'Causes and Effects of Climate Change',
        category: 'Combating Climate Change',
        description: 'A National Geographic video that explores the causes and far-reaching effects of climate change.',
        youtubeVideoId: 'oJAbATJCugs',
        duration: 3,
        quiz: [{ question: 'What is a visible effect of climate change?', options: ['More frequent sunny days', 'Melting glaciers and ice sheets', 'Cleaner oceans'], correctAnswer: 'Melting glaciers and ice sheets' }]
    },

    // --- Category: Waste Management ---
    {
        id: 2, 
        title: 'Recycling 101: The Basics', 
        category: 'Waste Management',
        description: 'Learn the dos and don\'ts of recycling to ensure your efforts are effective. This guide covers the basics.',
        youtubeVideoId: 'K3t_yKCI_Yw',
        duration: 2,
        quiz: [
            { question: 'Should you rinse your containers before recycling?', options: ['Yes, always', 'No, never'], correctAnswer: 'Yes, always' },
            { question: 'Are plastic bags typically recyclable in curbside bins?', options: ['Yes', 'No'], correctAnswer: 'No' },
        ]
    },
     {
        id: 8,
        title: 'The Journey of Your Recyclables',
        category: 'Waste Management',
        description: 'Ever wondered what happens to your waste after you put it in the recycling bin? This video shows the process.',
        youtubeVideoId: 'fdG-ng_g_J4',
        duration: 4,
        quiz: [{ question: 'What is a common first step at a recycling facility?', options: ['Melting plastics', 'Sorting materials', 'Shredding paper'], correctAnswer: 'Sorting materials' }]
    },
    {
        id: 9,
        title: 'Understanding Waste Segregation',
        category: 'Waste Management',
        description: 'Learn why separating waste at the source (like in your home) is crucial for effective recycling and waste management.',
        youtubeVideoId: 'JgB943y5Tz4',
        duration: 3,
        quiz: [{ question: 'What does "source segregation" mean?', options: ['Separating waste at the landfill', 'Separating waste where it is generated', 'A type of compost'], correctAnswer: 'Separating waste where it is generated' }]
    },
    {
        id: 10,
        title: 'Beginner\'s Guide to Composting',
        category: 'Waste Management',
        description: 'Turn your kitchen scraps into nutrient-rich soil! A simple guide to starting your own compost pile or bin.',
        youtubeVideoId: 'dRXNo7I3k7k',
        duration: 5,
        quiz: [{ question: 'Which of these should you NOT put in a compost bin?', options: ['Fruit peels', 'Eggshells', 'Meat and dairy products'], correctAnswer: 'Meat and dairy products' }]
    },

    // --- Category: Plantation & Reforestation ---
     {
        id: 11,
        title: 'How to Plant a Tree Properly',
        category: 'Plantation & Reforestation',
        description: 'Planting a tree seems simple, but there are right and wrong ways to do it. Learn the best techniques for success.',
        youtubeVideoId: 'd-u2s9vOFsQ',
        duration: 6,
        quiz: [{ question: 'Why is it important not to plant a tree too deep?', options: ['It looks better', 'The roots need oxygen to grow', 'It saves soil'], correctAnswer: 'The roots need oxygen to grow' }]
    },
    {
        id: 12,
        title: 'Why Reforestation is Important',
        category: 'Plantation & Reforestation',
        description: 'Discover the vital role that forests play in maintaining a healthy planet and why we need to restore them.',
        youtubeVideoId: '3B0t81b02wA',
        duration: 3,
        quiz: [{ question: 'Besides absorbing CO2, what is another major benefit of forests?', options: ['They provide habitats for wildlife', 'They make the sky bluer', 'They cool down the entire planet'], correctAnswer: 'They provide habitats for wildlife' }]
    },

    // --- Category: Water Conservation ---
    {
        id: 3, 
        title: 'Simple Water Conservation Tips', 
        category: 'Water Conservation',
        description: 'Discover simple yet powerful ways to conserve water in your daily life, helping to protect this precious resource.',
        youtubeVideoId: 'kpfb2o3sA-Y',
        duration: 1,
        quiz: [
            { question: 'Which action saves the most water?', options: ['Turning off the tap while brushing teeth', 'Taking shorter showers', 'Fixing a leaky toilet'], correctAnswer: 'Fixing a leaky toilet' },
        ]
    },
    {
        id: 13,
        title: 'Where Does Your Water Come From?',
        category: 'Water Conservation',
        description: 'An engaging look at the water cycle and the journey water takes to get to your tap.',
        youtubeVideoId: 'mGofC9t2toY',
        duration: 4,
        quiz: [{ question: 'What is the process of water turning into vapor called?', options: ['Precipitation', 'Condensation', 'Evaporation'], correctAnswer: 'Evaporation' }]
    },

    // --- Category: Biodiversity & Ecosystems ---
    {
        id: 4, 
        title: 'The Importance of Biodiversity', 
        category: 'Biodiversity & Ecosystems',
        description: 'Explore why biodiversity is crucial for a healthy planet and how the variety of life supports our own well-being.',
        youtubeVideoId: 'ErATB1to_cQ',
        duration: 5,
        quiz: [
            { question: 'What is biodiversity?', options: ['The variety of life on Earth', 'The amount of water in an ocean', 'The number of rocks in an area'], correctAnswer: 'The variety of life on Earth' },
            { question: 'What is the biggest threat to biodiversity today?', options: ['Habitat loss', 'Earthquakes', 'Hurricanes'], correctAnswer: 'Habitat loss' }
        ]
    },
     {
        id: 14,
        title: 'What is an Ecosystem?',
        category: 'Biodiversity & Ecosystems',
        description: 'Learn the definition of an ecosystem and how living organisms interact with their environment.',
        youtubeVideoId: 'bJEToQ49Yjc',
        duration: 3,
        quiz: [{ question: 'Which is an example of a biotic (living) part of an ecosystem?', options: ['Sunlight', 'A plant', 'A rock'], correctAnswer: 'A plant' }]
    },
    
    // --- Category: Renewable Energy ---
    {
        id: 5, 
        title: 'Renewable Energy Explained', 
        category: 'Renewable Energy',
        description: 'From solar to wind, this lesson breaks down the main types of renewable energy and why they are key to a sustainable future.',
        youtubeVideoId: '1kUE0BZtTRc',
        duration: 6,
        quiz: [
            { question: 'Which of the following is NOT a renewable energy source?', options: ['Solar', 'Wind', 'Natural Gas'], correctAnswer: 'Natural Gas' },
            { question: 'What device converts sunlight directly into electricity?', options: ['Wind turbine', 'Photovoltaic (PV) panel', 'Geothermal plant'], correctAnswer: 'Photovoltaic (PV) panel' },
        ]
    },
     {
        id: 15,
        title: 'How Do Solar Panels Work?',
        category: 'Renewable Energy',
        description: 'A simple explanation of the science behind solar panels and how they generate clean electricity from the sun.',
        youtubeVideoId: 'xKxIerO-lo8',
        duration: 5,
        quiz: [{ question: 'What are solar panels made of?', options: ['Glass', 'Silicon', 'Plastic'], correctAnswer: 'Silicon' }]
    },

    // --- Category: Sustainable Living ---
    {
        id: 16,
        title: 'What is Sustainable Living?',
        category: 'Sustainable Living',
        description: 'A quick introduction to the concept of sustainable living and how small changes can make a big impact.',
        youtubeVideoId: 'dzY1aK_21g4',
        duration: 2,
        quiz: [{ question: 'Sustainable living is about meeting our needs without compromising the ability of...?', options: ['Our neighbors', 'Future generations', 'Animals'], correctAnswer: 'Future generations' }]
    },
    {
        id: 17,
        title: 'The Problem with Fast Fashion',
        category: 'Sustainable Living',
        description: 'Learn about the environmental and social impacts of the fast fashion industry and what you can do about it.',
        youtubeVideoId: 'nGFkY1_I-gI',
        duration: 4,
        quiz: [{ question: 'A sustainable alternative to buying new clothes is...?', options: ['Buying more clothes', 'Thrifting (buying second-hand)', 'Only buying designer brands'], correctAnswer: 'Thrifting (buying second-hand)' }]
    },

    // --- Category: Eco-Innovation ---
     {
        id: 18,
        title: 'Biomimicry: Innovation Inspired by Nature',
        category: 'Eco-Innovation',
        description: 'Discover how scientists and engineers are looking to nature to solve complex human problems in sustainable ways.',
        youtubeVideoId: 'sfN2FFso_28',
        duration: 3,
        quiz: [{ question: 'What is biomimicry?', options: ['Copying animal sounds', 'Learning from and mimicking nature\'s strategies', 'A type of eco-friendly paint'], correctAnswer: 'Learning from and mimicking nature\'s strategies' }]
    },
    {
        id: 19,
        title: 'Vertical Farming',
        category: 'Eco-Innovation',
        description: 'Explore the concept of vertical farming and how it could revolutionize agriculture and make cities more sustainable.',
        youtubeVideoId: '1-qE_u23G3M',
        duration: 4,
        quiz: [{ question: 'What is a major benefit of vertical farming?', options: ['Uses more land than traditional farming', 'Uses less water and can be done in cities', 'Only grows one type of crop'], correctAnswer: 'Uses less water and can be done in cities' }]
    },
];