import React from "react";
import type { StaticImageData } from "next/image";
import { LuGraduationCap } from "react-icons/lu";
import eshwayImg from '/public/eshway.jpg';
import Fluttergram from '/public/fluttergram.png';
import gamesdomImg from '/public/Gamesdom.png';
import TrackerImg from '/public/issue-tracker.png';
import PestRobot from '/public/pestrobot.png';
import SmartPlug from '/public/smartplug.jpg';
import PaperAsh from '/public/paperash.png';
import Scheduled from '/public/scheduled.png';
import NParks from '/public/near.png';
import InfoTikImg from '/public/infotik.png';



export const links = [
    {
        name: "Home",
        hash: "#home",
    },
    {
        name: "About",
        hash: "#about",
    },
    {
        name: "Work",
        hash: "#work",
    },
    {
        name: "Experience",
        hash: "#experience",
    },
    {
        name: "Projects",
        hash: "#projects",
    },
    {
        name: "Skills",
        hash: "#skills",
    },
    {
        name: "Education",
        hash: "#education",
    },
    {
        name: "Contact",
        hash: "#contact",
    },
] as const;

export const educationData = [
    {
        title: "B.E. in Electronics & Computer Engineering",
        location: "Savitribai Phule Pune University (PESMCOE, Pune)",
        description:
            "Graduated with a CGPA of 8.7/10, specializing in Data Science.",
        icon: React.createElement(LuGraduationCap),
        date: "2021 - 2025",
    },
] as const;

export type ProjectItem = {
    title: string;
    description: string;
    tags: string[];
    imageUrl: StaticImageData;
    githubLink: string;
    deploymentLink?: string;
    category: "Web" | "Mobile";
};

export const projectsData: ProjectItem[] = [
    {
        title: "Pest Identification",
        description: "A React Native app controlling a Raspberry Pi robot for real-time pest detection using a YOLOv8 model deployed on AWS.",
        tags: ["React Native", "YOLOv8", "AWS", "Raspberry Pi", "Flask"],
        imageUrl: PestRobot,
        githubLink: "https://github.com/Kapil619/PestDetection",
        category: "Mobile",
    },
    {
        title: "Issue-Tracker",
        description:
            "A Next.js web app backed by SQL and Prisma where users can create, update, delete, and assign issues across a team.",
        tags: ["Next.js", "TypeScript", "SQL", "Tailwind", "Prisma"],
        imageUrl: TrackerImg,
        githubLink: "https://github.com/Kapil619/Issue-Tracker",
        deploymentLink: "https://issue-tracker-kapil619.vercel.app/",
        category: "Web",
    },
    {
        title: "GamesDom",
        description:
            "A React and TypeScript web app for searching games and browsing detailed metadata powered by the RAWG API.",
        tags: ["React", "TypeScript", "ChakraUI", "Tailwind"],
        imageUrl: gamesdomImg,
        githubLink: "https://github.com/Kapil619/GamesDom",
        deploymentLink: "https://games-dom.vercel.app/",
        category: "Web",
    },
    {
        title: "EnergyIQ - Smart Plug",
        description: "A cross-platform React Native app to monitor and control a custom-built ESP32 smart plug, featuring real-time data sync with Firebase.",
        tags: ["React Native", "IoT", "ESP32", "Firebase", "Expo"],
        imageUrl: SmartPlug,
        githubLink: "https://github.com/Kapil619/SmartPlug",
        category: "Mobile",
    },
    {
        title: "FlutterGram",
        description:
            "An Instagram clone built with Flutter and Firebase featuring posting, a live feed, likes, comments, an explore feed, and user profiles.",
        tags: ["Flutter", "Firebase", "Dart", "Provider"],
        imageUrl: Fluttergram,
        githubLink: "https://github.com/Kapil619/FlutterGram",
        category: "Mobile",
    },
];

export const skillsData = [
    { name: "TypeScript", src: "logos:typescript-icon" },
    { name: "JavaScript", src: "skill-icons:javascript" },
    { name: "React & React Native", src: "logos:react" },
    { name: "Expo", src: "logos:expo-icon" },
    { name: "Next.js", src: "devicon:nextjs" },
    { name: "Flutter", src: "devicon:flutter" },
    { name: "Dart", src: "logos:dart" },
    { name: "Electron", src: "logos:electron" },
    { name: "Redux", src: "logos:redux" },
    { name: "Node.js", src: "logos:nodejs-icon" },
    { name: "Python", src: "logos:python" },
    { name: "Java", src: "logos:java" },
    { name: "C++", src: "vscode-icons:file-type-cpp3" },
    { name: "Supabase", src: "logos:supabase-icon" },
    { name: "PostgreSQL", src: "logos:postgresql" },
    { name: "Firebase", src: "devicon:firebase" },
    { name: "AWS", src: "skill-icons:aws-dark" },
    { name: "MongoDB", src: "logos:mongodb-icon" },
    { name: "SQLite", src: "simple-icons:sqlite" },
    { name: "Docker", src: "logos:docker-icon" },
    { name: "Git", src: "devicon:git" },
] as const;

export type ExperienceItem = {
    title: string;
    company: string;
    description: string[];
    imageUrl?: StaticImageData | string;
    logoFallbackText?: string;
    dateStarted: string;
    dateEnded: string;
    isEarlier?: boolean;
};

export const experienceData: ExperienceItem[] = [
    {
        title: 'Software Engineer',
        company: 'Hipster Inc',
        description: [
            "Built and maintained production React Native applications serving 10K+ users across Android and iOS, managing releases on the App Store and Google Play.",
            "Built a React-based PDF and EPUB reading platform from scratch with viewport-scoped DOM rendering (3,000+ pages), synthetic pagination, and AI summary and translation features.",
            "Built a companion cross-platform mobile reading application from scratch in Flutter.",
            "Took over as solo native Java Android developer on a production mobile app, driving the Android release alongside the iOS (Swift) team.",
        ],
        imageUrl: "https://mir-s3-cdn-cf.behance.net/user/230/6a0bc2392750827.5ffd3e26d1787.png",
        dateStarted: "July 2025",
        dateEnded: "Present",
    },
    {
        title: 'SDE',
        company: 'SaffronAI',
        description: [
            "Led development of a cross-platform React Native application serving 500+ concurrent users on Android and iOS.",
            "Built serverless backend infrastructure using AWS Lambda, API Gateway, DynamoDB, SNS, SQS, and AWS CDK.",
            "Integrated Firebase Authentication, Firestore, and push notifications via AWS SNS, FCM, and APNs.",
            "Debugged EAS builds, ran performance testing, and optimized the app for production usage.",
        ],
        logoFallbackText: "SA",
        dateStarted: "Aug 2024",
        dateEnded: "Apr 2025",
    },
    {
        title: 'Development Lead',
        company: 'InfoTik',
        description: [
            "Led the development and deployment of a social media app using React Native and Firebase.",
            "Implemented Google Authentication, a commenting system, and a full UI revamp.",
            "Configured Google Play Console, optimized the EAS build pipeline, and resolved critical video playback issues.",
        ],
        imageUrl: InfoTikImg,
        dateStarted: "June 2024",
        dateEnded: "Aug 2024",
        isEarlier: true,
    },
    {
        title: 'Mobile Application Developer Intern',
        company: 'ESHWAY',
        description: [
            "Built and deployed Python scraping pipelines with Selenium and BeautifulSoup4, storing data in Firebase via AWS Lambda, Docker, and ECR.",
            "Revamped an existing Flutter project, resolved dependency compatibility issues, and implemented Google Sign-In and phone authentication.",
        ],
        imageUrl: eshwayImg,
        dateStarted: "December 2023",
        dateEnded: "January 2024",
        isEarlier: true,
    },
];

// Add this new array to your data.ts file

// Add this new array to your data.ts file

export type FeaturedWorkItem = {
    title: string;
    tagline: string;
    logoUrl?: StaticImageData | string;
    logoIcon?: string;
    logoFallbackText?: string;
    description: string;
    features: string[];
    tech: { name: string; icon: string }[];
    appStoreUrl?: string | null;
    playStoreUrl?: string | null;
    webUrl?: string | null;
    archivedStores?: ("appStore" | "playStore")[];
    isArchived?: boolean;
};

export const featuredWorkData: FeaturedWorkItem[] = [
    {
        title: "Scheduled",
        tagline: "AI Productivity & Scheduling Platform",
        logoUrl: Scheduled,
        description: "An AI-powered productivity platform for managing tasks, schedules, and structured data through natural language commands and real-time collaboration.",
        features: [
            "OpenAI-powered workflows and natural language parsing for tasks and custom tables.",
            "Two-way Google Calendar integration for syncing events and reminders.",
            "Real-time collaboration, push notifications, and offline synchronization.",
            "Supabase backend with authentication, feature flag rollouts, and image parsing.",
        ],
        tech: [
            { name: "React Native", icon: "logos:react" },
            { name: "Expo", icon: "logos:expo-icon" },
            { name: "TypeScript", icon: "logos:typescript-icon" },
            { name: "Supabase", icon: "logos:supabase-icon" },
            { name: "PostgreSQL", icon: "logos:postgresql" },
            { name: "OpenAI", icon: "simple-icons:openai" },
        ],
        appStoreUrl: "https://apps.apple.com/us/app/scheduled-organize-your-life/id6756072904",
        playStoreUrl: "https://play.google.com/store/apps/details?id=com.scheduled.scheduled",
    },
    {
        title: "Interactive PDF & EPUB Reading Platform",
        tagline: "Digital Library & AI Reader (Hipster Inc)",
        logoIcon: "mdi:book-open-page-variant-outline",
        description: "Built a production React reading platform for PDF and EPUB content from scratch, along with a companion cross-platform mobile reader in Flutter.",
        features: [
            "Viewport-scoped DOM rendering engine engineered to scale smoothly past 3,000+ pages.",
            "Synthetic pagination and text-annotation engine mapping unstructured data to document coordinates.",
            "Multilingual UI with AI summary, translation, and AI citation generation.",
            "Companion cross-platform mobile reading application built from scratch in Flutter.",
        ],
        tech: [
            { name: "React", icon: "logos:react" },
            { name: "TypeScript", icon: "logos:typescript-icon" },
            { name: "Flutter", icon: "devicon:flutter" },
            { name: "Dart", icon: "logos:dart" },
        ],
    },
    {
        title: "InfoTik",
        tagline: "Social Media Application",
        logoUrl: InfoTikImg,
        description: "A mobile app for a UK startup enabling users to share videos and photos, comment on posts, and interact with the community.",
        features: [
            "User authentication, video live feed, and real-time commenting.",
            "Personalized content recommendation feed.",
            "Real-time data sync with Firebase and Redux state management.",
        ],
        tech: [
            { name: "React Native", icon: "logos:react" },
            { name: "JavaScript", icon: "simple-icons:javascript" },
            { name: "Firebase", icon: "simple-icons:firebase" },
            { name: "Expo", icon: "logos:expo-icon" },
            { name: "Redux", icon: "logos:redux" },
        ],
        playStoreUrl: "https://play.google.com/store/apps/details?id=com.zeeshan_raza.infotik&hl=en_IN",
        archivedStores: ["appStore"],
    },
    {
        title: "NParks – Explore A Route",
        tagline: "Smart Wayfinding & Park Navigation App",
        logoUrl: NParks,
        description: "A location-based wayfinding mobile application developed for NParks that enables users to discover routes, navigate parks, and explore community spaces with real-time routing.",
        features: [
            "Multi-mode routing across Walk, Cycle, Public Transport, and Drive.",
            "Interactive Mapbox and OneMap route discovery with background geolocation.",
            "AR camera view for interactive map activities and route trails.",
            "Built to support 10K+ users with optimized state management and API caching.",
        ],
        tech: [
            { name: "React Native", icon: "logos:react" },
            { name: "TypeScript", icon: "logos:typescript-icon" },
            { name: "OneMap API", icon: "simple-icons:mapbox" },
            { name: "Redux / Context API", icon: "logos:redux" },
            { name: "Expo", icon: "logos:expo-icon" },
        ],
        archivedStores: ["appStore", "playStore"],
        isArchived: true,
    },
    {
        title: "PaperAsh",
        tagline: "Private AI Journaling Companion",
        logoUrl: PaperAsh,
        description: "A cross-platform AI journaling app built with local-first storage, secure social authentication, and in-app subscription monetization.",
        features: [
            "AI-powered journal reflection and multi-turn contextual chat per journal.",
            "Apple Sign-In and Google Sign-In authentication with secure token storage.",
            "Subscription flows via RevenueCat with entitlement gating and cross-device sync.",
            "Offline-first SQLite storage with background sync to Supabase.",
        ],
        tech: [
            { name: "React Native", icon: "logos:react" },
            { name: "Supabase", icon: "logos:supabase-icon" },
            { name: "RevenueCat", icon: "simple-icons:revenuecat" },
            { name: "Expo", icon: "logos:expo-icon" },
            { name: "SQLite", icon: "simple-icons:sqlite" },
            { name: "PostHog", icon: "simple-icons:posthog" },
        ],
        archivedStores: ["appStore"],
        isArchived: true,
    },
    {
        title: "SaffronAI",
        tagline: "AI-Powered Investment Analyzer",
        logoFallbackText: "SA",
        description: "A cross-platform wealth management app serving 500+ concurrent users with portfolio analytics, financial scores, and real-time notifications.",
        features: [
            "Investment tracking through custom-built charts and portfolio metrics.",
            "Serverless backend built with AWS Lambda, API Gateway, and DynamoDB.",
            "Real-time alerts via AWS SNS, SQS, FCM, and APNs.",
            "Firebase OTP and custom API verification with deep linking.",
        ],
        tech: [
            { name: "React Native", icon: "logos:react" },
            { name: "TypeScript", icon: "logos:typescript-icon" },
            { name: "Expo", icon: "logos:expo-icon" },
            { name: "AWS CloudWatch", icon: "logos:aws-cloudwatch" },
            { name: "AWS", icon: "logos:aws" },
        ],
        archivedStores: ["appStore", "playStore"],
        isArchived: true,
    },
];






