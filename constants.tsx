import { 
  Building2, 
  Smartphone, 
  Server, 
  ShieldCheck, 
  Layers, 
  CalendarClock, 
  Headset, 
  Award, 
  FileText, 
  Send
} from 'lucide-react';
import { SlideData, SlideType, TimelinePhase } from './types';

export const TIMELINE_DATA: TimelinePhase[] = [
  {
    phase: "Phase 1",
    title: "Discovery & Design",
    duration: "2 Weeks",
    deliverables: ["Requirement Analysis", "Dunes Club UI/UX Theme", "DB Schema", "Integration Specs"]
  },
  {
    phase: "Phase 2",
    title: "Core Development",
    duration: "4 Weeks",
    deliverables: ["API Construction", "Database Setup", "Auth System", "Payment Gateway"]
  },
  {
    phase: "Phase 3",
    title: "Mobile App",
    duration: "5 Weeks",
    deliverables: ["Member App (iOS/Android)", "QR Access", "Booking System", "Biometrics"]
  },
  {
    phase: "Phase 4",
    title: "Admin Dashboard",
    duration: "2 Weeks",
    deliverables: ["Operational Panel", "Reporting", "Member Analytics", "Access Logs"]
  },
  {
    phase: "Phase 5",
    title: "QA & Security",
    duration: "2 Weeks",
    deliverables: ["End-to-End Testing", "Penetration Testing", "UAT", "Optimization"]
  },
  {
    phase: "Phase 6",
    title: "Launch",
    duration: "1 Week",
    deliverables: ["App Store Deployment", "Staff Workshops", "Handover", "Go-Live"]
  }
];

export const SLIDES: SlideData[] = [
  {
    id: '1',
    type: SlideType.LANDING,
    title: "Smart Club Management System",
    subtitle: "Digital Transformation Proposal",
    content: {
      preparedBy: "Confstep",
      tagline: "Elevating the Member Experience",
      date: "November 2025"
    },
    icon: Building2
  },
  {
    id: '2',
    type: SlideType.TWO_COLUMN,
    title: "Executive Summary",
    subtitle: "Modernizing Dunes Club Operations",
    content: {
      left: [
        "A bespoke, enterprise-grade management ecosystem designed specifically for Dunes Club Amman.",
        "Seamlessly integrates a premium Mobile App, powerful Web Dashboard, and Hikvision security hardware.",
        "Focuses on elevating member exclusivity, streamlining operations, and ensuring robust security."
      ],
      right: {
        highlight: "16 Weeks",
        highlightLabel: "Project Timeline",
        description: "A comprehensive turnkey solution delivering a robust ecosystem from design to deployment."
      }
    },
    icon: FileText
  },
  {
    id: '3',
    type: SlideType.GRID_CARDS,
    title: "The Member App",
    subtitle: "Premium Flutter Experience (iOS & Android)",
    icon: Smartphone,
    content: [
      {
        title: "Digital Access",
        items: [
          "Dynamic QR Code Entry",
          "FaceID / TouchID Login",
          "Family Account Linking",
          "Digital Membership Card"
        ]
      },
      {
        title: "Lifestyle & Events",
        items: [
          "Event RSVP & Ticketing",
          "Facility Booking (Courts/Halls)",
          "Guest Invitations via App",
          "Push Notifications for Offers"
        ]
      },
      {
        title: "Financial Ease",
        items: [
          "Subscription Renewals",
          "Top-up Wallet",
          "Billing History",
          "Multiple Payment Gateways"
        ]
      },
      {
        title: "Tech Specs",
        items: [
          "Smooth 60fps Performance",
          "Offline Mode Support",
          "Secure Data Encryption",
          "Bilingual (Arabic/English)"
        ]
      }
    ]
  },
  {
    id: '3.1',
    type: SlideType.APP_SHOWCASE,
    title: "User Experience Design",
    subtitle: "Modern, Intuitive, & Exclusive",
    content: {
      description: "A seamless mobile experience designed to put club services at the member's fingertips. From digital entry to event booking, everything is just a tap away.",
      features: ["Personalized Dashboard", "Digital ID Card", "One-Tap Booking"]
    }
  },
  {
    id: '4',
    type: SlideType.BULLET_LIST,
    title: "Admin Command Center",
    subtitle: "Total Operational Control",
    icon: Server,
    content: [
      {
        heading: "Club Dashboard",
        points: ["Live occupancy tracking", "Revenue heatmaps", "Staff activity logs", "Daily/Monthly KPIs"]
      },
      {
        heading: "Member Relations",
        points: ["Digital KYC management", "Family tree mapping", "Access privilege control", "Automated renewal alerts"]
      },
      {
        heading: "Visitor Management",
        points: ["Pre-approved guest lists", "Blacklist enforcement", "Gate pass generation", "VIP arrival notifications"]
      },
      {
        heading: "Finance & Reporting",
        points: ["Automated invoicing", "Payment reconciliation", "Exportable financial reports", "Audit trails"]
      }
    ]
  },
  {
    id: '4.1',
    type: SlideType.DASHBOARD_SHOWCASE,
    title: "Web Administration Panel",
    subtitle: "Data-Driven Decisions",
    content: {
      description: "A comprehensive control panel providing real-time insights into club operations, membership statistics, and financial performance.",
      features: ["Real-time Analytics", "Access Logs", "Financial Reports"]
    }
  },
  {
    id: '5',
    type: SlideType.TWO_COLUMN,
    title: "Security Integration",
    subtitle: "Hikvision Ecosystem Sync",
    icon: ShieldCheck,
    content: {
      left: [
        "Direct handshake with Hikvision Access Terminals.",
        "Real-time synchronization of member permissions.",
        "Anti-passback enforcement to prevent card sharing.",
        "Instant lockout for expired or suspended members."
      ],
      right: {
        type: 'list',
        title: "Smart Surveillance",
        items: [
          "Live camera feeds within Admin Dashboard",
          "Automated incident tagging",
          "License plate recognition sync",
          "Biometric attendance logs",
          "Crowd density alerts"
        ]
      }
    }
  },
  {
    id: '7',
    type: SlideType.TIMELINE,
    title: "Roadmap to Launch",
    subtitle: "16 Weeks Execution Plan",
    icon: CalendarClock,
    content: TIMELINE_DATA
  },
  {
    id: '8',
    type: SlideType.BULLET_LIST,
    title: "Support & Warranty",
    subtitle: "Commitment to Excellence",
    icon: Headset,
    content: [
      {
        heading: "12-Month Warranty",
        points: ["Full bug fix coverage", "Performance monitoring", "Security patch updates"]
      },
      {
        heading: "Support Channels",
        points: ["Dedicated account manager", "24/7 Critical emergency line", "Email ticketing system"]
      },
      {
        heading: "Maintenance",
        points: ["Regular database optimization", "Server health checks", "Backup integrity verification"]
      },
      {
        heading: "Evolution",
        points: ["Quarterly strategy reviews", "Minor feature enhancements included"]
      }
    ]
  },
  {
    id: '9',
    type: SlideType.GRID_CARDS,
    title: "Why Confstep?",
    subtitle: "Your Technical Partner",
    icon: Award,
    content: [
      {
        title: "Domain Expertise",
        items: ["Club management specialists", "Deep Hikvision API knowledge", "High-traffic system architects"]
      },
      {
        title: "Quality First",
        items: ["Rigorous testing standards", "Pixel-perfect UI implementation", "Enterprise-grade security"]
      },
      {
        title: "Partnership",
        items: ["Transparent agile process", "Weekly progress demos", "Long-term vision alignment"]
      },
      {
        title: "Local Presence",
        items: ["Based in Amman", "On-site availability", "Understanding of local culture"]
      }
    ]
  },
  {
    id: '10',
    type: SlideType.CLOSING,
    title: "Next Steps",
    subtitle: "Ready to Transform Dunes Club?",
    icon: Send,
    content: {
      steps: [
        "Proposal Review",
        "Technical Workshop",
        "Contract Signing",
        "Project Kickoff"
      ],
      contact: {
        company: "Confstep",
        email: "sales@confstep.tech",
        phone: "+96265810578",
        web: "www.confstep.tech"
      },
      validity: "Valid for 60 days"
    }
  }
];