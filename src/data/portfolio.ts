export const personalInfo = {
  name: "Hamza Ibrahim Ahmad Alsarsour",
  title: "Senior Mobile Developer & Founder",
  location: "Amman, Jordan (Open to Remote - Global)",
  email: "hamzehamooz@gmail.com",
  whatsapp: {
    number: "+962780691315",
    url: `https://wa.me/962780691315?text=${encodeURIComponent(
      "Hello Hamza, I would like to invite you to discuss a client service project or a career opportunity.\n\nمرحباً حمزة، أود دعوتك للتقديم أو مناقشة مشروع / خدمة عملاء أو فرصة وظيفية."
    )}`
  },
  summary: "A highly organized and hardworking mobile application specialist with 10+ years of experience building innovative, user-friendly mobile and web solutions. Passionate about cross-platform development, clean architecture, and delivering exceptional digital experiences. Founder of Task Foundation LLC, dedicated to driving innovation through cutting-edge technology.",
  highlights: {
    experience: "10+ years",
    linkedinFollowers: "1,441",
    connections: "500+",
    education: "B.S. Computer Information Systems, University of Jordan (2004-2008)"
  },
  socialLinks: {
    linkedin: "https://www.linkedin.com/in/hamza-ibrahim-8380144a/",
    github: "https://github.com/hamze-ibraheem",
    website: "https://taskfoundation.net",
    hackerrank: "https://www.hackerrank.com/profile/hamze_85",
    portfolioSlides: "https://docs.google.com/presentation/d/1JkkjnTeczld_7IbXmm998xUeEDCz1pH9s6C9GdcGzng/edit?usp=sharing",
    upwork: "https://www.upwork.com/freelancers/hamzaahmad6",
    mostaql: "https://mostaql.com/u/HamzeSarsour",
    udemy: "https://www.udemy.com/user/hamze-sarsour/",
    w3profile: "https://www.w3profile.com/hamzaalsarsour/"
  }
};

export const skills = {
  primary: [
    "Android Development",
    "iOS Development",
    "Cross-platform Development",
    "Flutter (Dart)",
    "Clean Architecture",
    "MVVM / MVP / MVC",
    "Firebase",
    "REST APIs / Web Services",
    "Laravel",
    "Supabase",
    "SQL / SQLite / MySQL",
    "Agile/Scrum"
  ],
  tags: [
    "Flutter", "Dart", "Android", "iOS", "Kotlin", "Swift", "Java", "C#", 
    "JavaScript", "Python", "Firebase", "REST API", "MVVM", 
    "Clean Architecture", "Agile", "JIRA", "Git"
  ]
};

export const experience = [
  {
    role: "Full Stack Developer (Web/Mobile)",
    company: "iDoc Health Technology",
    duration: "Jun 2026 - Nov 2026",
    location: "Remote / Amman, Jordan",
    description: "Developed and maintained full-stack web and mobile healthcare solutions, aligning technical architecture with product and clinical workflows.",
    skills: ["Full Stack", "Web Development", "Mobile Development", "Flutter", "REST APIs"]
  },
  {
    role: "Senior Mobile Developer",
    company: "Nextwo Co.",
    duration: "Nov 2022 - May 2026",
    location: "Amman, Jordan (On-site)",
    description: "Lead mobile development projects, implement clean architecture, mentor team members.",
    skills: ["Cross-platform Development", "Android", "iOS", "Flutter", "Dart", "MVVM"]
  },
  {
    role: "Founder & CEO",
    company: "Task Foundation LLC",
    duration: "Feb 2012 - Present",
    location: "Remote (US-based)",
    description: "Delivering cutting-edge mobile and web app development solutions, top-notch SaaS offerings and premium services. From concept to deployment, we ensure our clients' visions become reality with seamless user experiences and impactful results."
  },
  {
    role: "Quality Control / Web Developer",
    company: "Eivan's Photo and Video",
    duration: "Mar 2022 - Aug 2023",
    description: "Ensured high quality standards and developed web solutions."
  },
  {
    role: "Senior Mobile Developer",
    company: "Nextwo Co.",
    duration: "Jun 2021 - Sep 2021",
    description: "Maintained and developed mobile applications."
  },
  {
    role: "Android Developer",
    company: "AWM for Creativity",
    duration: "May 2020 - Jan 2021",
    description: "Developed native Android applications, collaborated with design and backend teams."
  },
  {
    role: "Android Developer",
    company: "Competitive Intelligence",
    duration: "Jul 2018 - Feb 2019",
    description: "Built scalable Android solutions."
  },
  {
    role: "Android Developer",
    company: "Exso",
    duration: "Jan 2016 - Aug 2016",
    description: "Focused on Android app architecture and feature development."
  },
  {
    role: "Android Developer",
    company: "Control Call",
    duration: "Jan 2015 - Jul 2015",
    description: "Initial Android development role, laying the foundation for mobile expertise."
  }
];

export const projects: any[] = [
  {
    name: "TalabatySaaS",
    duration: "2026",
    description: "An AI-powered restaurant management system and Food OS built for cloud kitchens and multi-branch chains. It combines AI demand forecasting, automated purchase orders, Menu Vision OCR, smart fleet dispatch, POS workflows, and native Flutter apps with regional ZATCA e-invoicing compliance.",
    image: "/banners/talabatysaas.png",
    tags: ["AI Coding", "SaaS", "Flutter", "Web App"],
    links: [{ label: "View Project", url: "https://talabatysaas.com/home" }],
    liveString: "View Project",
  },
  {
    name: "Gamers Techies",
    duration: "2026",
    description: "An all-in-one esports, gaming community, and creator hub platform. It brings together automated tournament brackets with live scoring, short-form gaming reels, teammate discovery, and unified cross-platform creator analytics across Twitch, YouTube, and Discord.",
    image: "/banners/gamerstechies.png",
    tags: ["AI Coding", "Web App", "Gaming", "SaaS"],
    links: [{ label: "View Project", url: "https://gamerstechies.com" }],
    liveString: "View Project",
  },
  {
    name: "Gamers Techies Subscribers",
    duration: "2026",
    description: "The dedicated creator monetization and membership portal for the Gamers Techies ecosystem. Designed for gaming creators and communities, it powers tiered subscriptions, exclusive member rewards, tipping mechanics, and real-time subscriber analytics.",
    image: "/banners/gamerstechies-subscribers.svg",
    tags: ["AI Coding", "Web App", "Gaming", "SaaS"],
    links: [{ label: "View Project", url: "https://subscribers.gamerstechies.com" }],
    liveString: "View Project",
  },
  {
    name: "Neon Framework",
    duration: "2026",
    description: "A standalone, Dart-based native mobile UI framework for Android and iOS that maps directly to native platform components without heavy custom graphics engines. Powered by NeonLang (.neon), the neonc compiler, and Neon Studio IDE with live dual-OS previews and built-in AI agent integration.",
    image: "/banners/neonframework.svg",
    tags: ["AI Coding", "Framework", "Dart", "Mobile App"],
    links: [{ label: "View Project", url: "https://neonframework.dev" }],
    liveString: "View Project",
  },
  {
    name: "Agentics Omni",
    duration: "2026",
    description: "An AI-driven multi-agent operational command center engineered to orchestrate autonomous workflows and unify cross-channel operations. Built to connect siloed systems, monitor live activity, predict bottlenecks, and automate intelligent decision-making at scale.",
    image: "/banners/agenticsomni.svg",
    tags: ["AI Coding", "AI Agents", "Web App", "SaaS"],
    links: [{ label: "View Project", url: "https://agenticsomni.com" }],
    liveString: "View Project",
  },
  {
    name: "Gaming channel Flutter Flow app",
    gallery: ["/gallery/gaming-channel/slide-2.jpg"],
    duration: "2018 - Present",
    description: "Mobile app to list my youtube latest gaming videos with personal api backend youtube key.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Flutter"],
    links: [{ label: "View Project", url: "https://play.google.com/store/apps/details?id=com.hamzaibrahim.gamersclub" }],
    liveString: "View Project",
  },
  {
    name: "Smart Food ordering Flutter app with Chatgpt + Flutter Web admin",
    gallery: ["/gallery/smart-food-ordering/slide-3.jpg"],
    duration: "2018 - Present",
    description: "Mobile app to list restaurants and its food by categories and smart favorite food generated by admins depending on user latest orders.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Flutter"],
    links: [{ label: "View Project", url: "https://restaurantfoodflutteradmin.taskfoundation.net/#/sign-in" }],
    liveString: "View Project",
  },
  {
    name: "News listing Flutter Mobile app",
    duration: "2018 - Present",
    description: "It was a flutter mobile application built from scratch with latest flutter tools and packages.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Flutter"],
  },
  {
    name: "Calendar meetings Flutter Mobile app",
    duration: "2018 - Present",
    description: "Meeting status booking and editing filtering and searching about meetings.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Flutter"],
  },
  {
    name: "Tasks management Flutter Mobile app",
    duration: "2018 - Present",
    description: "Task creating editing deleting filtering and searching with assigning feature to other users.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Flutter"],
  },
  {
    name: "Virtual health care Flutter Mobile app",
    duration: "2018 - Present",
    description: "Medical health care mobile application for doctors and patients to book patient visit with doctor.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Flutter"],
  },
  {
    name: "Sanad Flutter App",
    gallery: ["/gallery/sanad/slide-8.jpg"],
    duration: "2018 - Present",
    description: "Birth Date Certificate Form Wizard.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Flutter"],
  },
  {
    name: "MyTrend Flutter App",
    gallery: ["/gallery/mytrend/slide-9.jpg"],
    duration: "2018 - Present",
    description: "Social Network app.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Flutter"],
  },
  {
    name: "Toyota Flutter App",
    gallery: ["/gallery/toyota/slide-10.jpg"],
    duration: "2018 - Present",
    description: "Car checkup and maintenance order app.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Flutter"],
  },
  {
    name: "LabGo Flutter App",
    gallery: ["/gallery/labgo/slide-11.jpg"],
    duration: "2018 - Present",
    description: "List of PS experiments, register your account, login, solve experiment.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Flutter"],
  },
  {
    name: "Playstation Gift Cards Flutter App",
    gallery: ["/gallery/playstation-gift-cards/slide-12.jpg"],
    duration: "2018 - Present",
    description: "List of PS store cards, register, place orders.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Flutter"],
  },
  {
    name: "Chat Flutter App",
    gallery: ["/gallery/chat-flutter/slide-13.jpg"],
    duration: "2018 - Present",
    description: "List of users chat messages, send message to all.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Flutter"],
  },
  {
    name: "My Great PLaces Flutter App",
    gallery: ["/gallery/my-great-places/slide-14.jpg"],
    duration: "2018 - Present",
    description: "List of my favorite places, pickup place with screenshot and location.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Flutter"],
  },
  {
    name: "Coronavirus Tracker Flutter App",
    gallery: ["/gallery/coronavirus-tracker/slide-15.jpg"],
    duration: "2018 - Present",
    description: "List of coronavirus cases.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Flutter"],
    links: [{ label: "View Project", url: "https://appetize.io/app/4h7gpt..." }],
    liveString: "View Project",
  },
  {
    name: "My Shop Flutter App",
    gallery: ["/gallery/my-shop/slide-16.jpg"],
    duration: "2018 - Present",
    description: "Select list of products, manage your products, add to cart.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Flutter"],
  },
  {
    name: "Need for Ride Android App",
    gallery: ["/gallery/need-for-ride-android/slide-17.jpg"],
    duration: "2018 - Present",
    description: "Cab Booking Application to drive you to your locations.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Android"],
    links: [{ label: "View Project", url: "https://play.google.com/store/apps/details?id=com.taskfoundation.needforride" }],
    liveString: "View Project",
  },
  {
    name: "Need for Ride iOS App",
    gallery: ["/gallery/need-for-ride-ios/slide-18.jpg"],
    duration: "2018 - Present",
    description: "The iOS companion app for Need for Ride, featuring dedicated driver and passenger role selection, authentication, and cab booking flows.",
    image: "/banners/need-for-ride-ios.svg",
    tags: ["Mobile App", "iOS"],
  },
  {
    name: "AWM Store Android App",
    gallery: ["/gallery/awm-store/slide-19.jpg"],
    duration: "2018 - Present",
    description: "AWM Stores e-commerce application to buy products.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Android"],
  },
  {
    name: "AWM Store Delivery Flutter App",
    gallery: ["/gallery/awm-store-delivery/slide-20.jpg"],
    duration: "2018 - Present",
    description: "AWM Stores e-commerce delivery application to deliver products to customers.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Flutter"],
  },
  {
    name: "JOCOM Ticketing Android App",
    gallery: ["/gallery/jocom-ticketing/slide-21.jpg"],
    duration: "2018 - Present",
    description: "Ticketing system helps you find issues, analyze them deeper.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Android"],
    links: [{ label: "View Project", url: "https://play.google.com/store/apps/details?id=com.jocom.ticketing" }],
    liveString: "View Project",
  },
  {
    name: "MISK FM Android App",
    gallery: ["/gallery/misk-fm/slide-22.jpg"],
    duration: "2018 - Present",
    description: "A diverse Arabic-language community radio station.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Android"],
    links: [{ label: "View Project", url: "https://play.google.com/store/apps/details?id=com.dot.misk" }],
    liveString: "View Project",
  },
  {
    name: "Sparky's Store Android App",
    gallery: ["/gallery/sparkys-store/slide-23.jpg"],
    duration: "2018 - Present",
    description: "Sparkys Store mobile application provides set of special services for entertainment centers.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Android"],
    links: [{ label: "View Project", url: "https://play.google.com/store/apps/details?id=com.dot.sparkeys" }],
    liveString: "View Project",
  },
  {
    name: "Gamification Project",
    gallery: ["/gallery/gamification-project/slide-24.jpg", "/gallery/gamification-project/slide-25.jpg", "/gallery/gamification-project/slide-26.jpg", "/gallery/gamification-project/slide-27.jpg", "/gallery/gamification-project/slide-28.jpg", "/gallery/gamification-project/slide-29.jpg"],
    duration: "2018 - Present",
    description: "A gamification educational app based on questions randomly generated.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App"],
  },
  {
    name: "Gamification Android App",
    gallery: ["/gallery/gamification-android-app/slide-30.jpg", "/gallery/gamification-android-app/slide-31.jpg", "/gallery/gamification-android-app/slide-32.jpg"],
    duration: "2018 - Present",
    description: "The dedicated Android mobile app for Knowledge Charger gamification—featuring quizzes, leaderboards, badges, weekly/monthly/yearly trophies, and point redemptions.",
    image: "/banners/gamification-android-app.svg",
    tags: ["Mobile App", "Android"],
    links: [{ label: "View Project", url: "https://play.google.com/store/apps/details?id=com.mshatarah.knowledgecharger" }],
    liveString: "View Project",
  },
  {
    name: "TPI Tourism App Project",
    gallery: ["/gallery/tpi-tourism/slide-33.jpg", "/gallery/tpi-tourism/slide-34.jpg", "/gallery/tpi-tourism/slide-35.jpg"],
    duration: "2018 - Present",
    description: "Book your ticket to your best place.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App"],
  },
  {
    name: "IDEE Android Social App Project",
    gallery: ["/gallery/idee-social/slide-36.jpg", "/gallery/idee-social/slide-37.jpg", "/gallery/idee-social/slide-38.jpg", "/gallery/idee-social/slide-39.jpg"],
    duration: "2018 - Present",
    description: "Idee social chat network mobile application to share with your friends.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Android"],
  },
  {
    name: "Best Taxi Android App Project",
    gallery: ["/gallery/best-taxi/slide-40.jpg", "/gallery/best-taxi/slide-41.jpg"],
    duration: "2018 - Present",
    description: "Book your nearest taxi and start your trip to destination.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Android"],
    links: [{ label: "View Project", url: "https://play.google.com/store/apps/details?id=com.jolifeapp.besttaxi" }],
    liveString: "View Project",
  },
  {
    name: "Scoot, Scoot Driver Android Apps Project",
    gallery: ["/gallery/scoot/slide-42.jpg", "/gallery/scoot/slide-43.jpg"],
    duration: "2018 - Present",
    description: "Book from available around scooters or cars to deliver food.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Android"],
    links: [{ label: "View Project", url: "https://play.google.com/store/apps/details?id=com.challengcode.scootjo" }],
    liveString: "View Project",
  },
  {
    name: "Qmarketon Android, iOS App Project",
    gallery: ["/gallery/qmarketon/slide-44.jpg", "/gallery/qmarketon/slide-45.jpg"],
    duration: "2018 - Present",
    description: "Login with subscription of your username and password, start post your ads.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Android","iOS"],
  },
  {
    name: "Salalem Android, iOS App Project",
    gallery: ["/gallery/salalem/slide-46.jpg", "/gallery/salalem/slide-47.jpg"],
    duration: "2018 - Present",
    description: "The application of Salalem is an application based on the idea of facilitating the process of communication.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Android","iOS"],
  },
  {
    name: "Tasty Meals Android, iOS App Flutter Project",
    gallery: ["/gallery/tasty-meals/slide-48.jpg", "/gallery/tasty-meals/slide-49.jpg"],
    duration: "2018 - Present",
    description: "The application build with cross platform SDK witch is Flutter provided from google.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Flutter","Android","iOS"],
  },
  {
    name: "Personal Expenses Android, iOS App Flutter Project",
    gallery: ["/gallery/personal-expenses/slide-50.jpg"],
    duration: "2018 - Present",
    description: "The application calculate a current user daily expenses with charts.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Flutter","Android","iOS"],
  },
  {
    name: "Notes App Project",
    gallery: ["/gallery/notes-app/slide-51.jpg"],
    duration: "2018 - Present",
    description: "Take and save you important Notes android app.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App"],
    links: [{ label: "View Project", url: "https://github.com/hamze-ibraheem/NotesApp" }],
    liveString: "View Project",
  },
  {
    name: "Memorable Places Project",
    gallery: ["/gallery/memorable-places/slide-52.jpg"],
    duration: "2018 - Present",
    description: "Save your latest visited locations android app.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App"],
    links: [{ label: "View Project", url: "https://github.com/hamze-ibraheem/MemorablePlaces" }],
    liveString: "View Project",
  },
  {
    name: "What's The Weather Project",
    gallery: ["/gallery/whats-the-weather/slide-53.jpg"],
    duration: "2018 - Present",
    description: "Get country weather android app.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App"],
    links: [{ label: "View Project", url: "https://github.com/hamze-ibraheem/WhatsTheWeather" }],
    liveString: "View Project",
  },
  {
    name: "TikTakTok Android Game Project",
    gallery: ["/gallery/tiktaktok/slide-54.jpg"],
    duration: "2018 - Present",
    description: "TikTakTok game.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","Android"],
    links: [{ label: "View Project", url: "https://github.com/hamze-ibraheem/TikTakTokGame" }],
    liveString: "View Project",
  },
  {
    name: "Open Weather API iOS APP",
    gallery: ["/gallery/open-weather-ios/slide-55.jpg"],
    duration: "2018 - Present",
    description: "Search for given city name weather information.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    tags: ["Mobile App","iOS"],
  }
];

export const certifications = [
  { name: "Automation Z Course", source: "YouTube Video Creation, Analytics", date: "Jun 2024" },
  { name: "Supabase for Flutter Developers", source: "Udemy", date: "Sep 2024" },
  { name: "Gaming License", source: "H2 Academy", date: "Jun 2024" },
  { name: "Flutter & Dart: SOLID Principles and Top Design Patterns", source: "Udemy", date: "Recent" },
  { name: "Flutterflow Crash Course For Beginners", source: "Udemy", date: "Jan 2024" },
  { name: "Learn GetX Flutter & Firebase", source: "Udemy", date: "Dec 2022" },
  { name: "Flutter Clean Architecture [Flutter 3]", source: "Udemy", date: "Dec 2022" },
  { name: "Flutter & Dart - The Complete Guide", source: "Udemy", date: "Dec 2021" },
  { name: "Full Stack Development Track", source: "Udacity", date: "Nov 2019" },
  { name: "Android Development Track", source: "Udacity", date: "Sep 2019" }
];

export const testimonials = [
  {
    name: "Anas Naser Murad",
    role: "PHP/Laravel & Vue.js Developer",
    content: "It was a great professional to work with Hamza. We worked together at AWM for Creativity and he helped me a lot to get started and also to understand internal processes. His work ethics is immaculate and so easy to work with. He goes out of his way when you ask for some help and guidance. Thanks a lot, Hamza! You made the transition relatively smooth for me and was very helpful."
  },
  {
    name: "Hamza Aljazara",
    role: "Senior Software Engineer",
    content: "Hamza Al Sarsour is one of the most valuable people I have ever met. Both smart and professional. Experienced, deadline oriented and intelligent person. Highly recommended."
  },
  {
    name: "Bilal Sammour",
    role: "Senior Mobile Apps Engineer | Top 3%",
    content: "Hamza is one of the most valuable people I have ever met. Both smart and professional. Experienced, deadline oriented and intelligent person. I highly recommend Hamza. He is positive and helpful. He has never hesitated to provide support when needed."
  }
];

export const services = [
  { name: "Android Development", icon: "smartphone" },
  { name: "iOS Development", icon: "apple" },
  { name: "Cross-Platform (Flutter)", icon: "layers" },
  { name: "Web Development", icon: "monitor" },
  { name: "Application Architecture", icon: "git-merge" },
  { name: "SaaS Development", icon: "cloud" },
  { name: "Educational Consulting", icon: "book-open" },
  { name: "Digital Marketing", icon: "trending-up" }
];
