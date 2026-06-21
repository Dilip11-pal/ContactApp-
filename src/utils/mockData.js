export const DEFAULT_CONTACTS = [
  {
    id: "1",
    firstName: "Sarah",
    lastName: "Jenkins",
    phone: "+1 (555) 234-5678",
    email: "sarah.j@techcorp.com",
    company: "TechCorp Solutions",
    jobTitle: "Senior Product Designer",
    category: "Work",
    birthday: "1992-08-14",
    notes: "Key contact for the redesign project. Always prefers email over phone calls.",
    favorite: true,
    avatar: {
      type: "emoji",
      bg: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", // Purple/Indigo
      emoji: "🎨",
      initials: "SJ"
    },
    createdAt: "2026-01-15T08:30:00.000Z"
  },
  {
    id: "2",
    firstName: "David",
    lastName: "Chen",
    phone: "+1 (555) 876-5432",
    email: "dchen@gmail.com",
    company: "",
    jobTitle: "",
    category: "Friends",
    birthday: "1994-03-22",
    notes: "Met at the photography club. He shoots with a Fujifilm X-T5.",
    favorite: true,
    avatar: {
      type: "initials",
      bg: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)", // Emerald/Green
      emoji: "📷",
      initials: "DC"
    },
    createdAt: "2026-02-10T14:15:22.000Z"
  },
  {
    id: "3",
    firstName: "Mom",
    lastName: "",
    phone: "+1 (555) 987-6543",
    email: "mom@home.net",
    company: "",
    jobTitle: "Retired Teacher",
    category: "Family",
    birthday: "1965-11-05",
    notes: "Remember to call on Sundays! Birthday is early November.",
    favorite: true,
    avatar: {
      type: "emoji",
      bg: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)", // Rose/Pink
      emoji: "❤️",
      initials: "M"
    },
    createdAt: "2025-12-01T09:00:00.000Z"
  },
  {
    id: "4",
    firstName: "Marcus",
    lastName: "Aurelius",
    phone: "+1 (555) 432-1098",
    email: "marcus.aurelius@stoic.org",
    company: "Roman Senate",
    jobTitle: "Philosopher & Emperor",
    category: "School",
    birthday: "0121-04-26",
    notes: "Author of Meditations. Remind him about journal writing.",
    favorite: false,
    avatar: {
      type: "initials",
      bg: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)", // Sunset Orange
      emoji: "🏛️",
      initials: "MA"
    },
    createdAt: "2026-03-01T11:45:10.000Z"
  },
  {
    id: "5",
    firstName: "Elena",
    lastName: "Rostova",
    phone: "+1 (555) 345-6789",
    email: "elena.rostova@designco.uk",
    company: "DesignCo",
    jobTitle: "Lead Frontend Architect",
    category: "Work",
    birthday: "1989-12-30",
    notes: "Great resource for advanced CSS layout issues and React architecture.",
    favorite: false,
    avatar: {
      type: "emoji",
      bg: "linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)", // Aqua Blue
      emoji: "💻",
      initials: "ER"
    },
    createdAt: "2026-05-18T16:20:05.000Z"
  }
];

export const AVATAR_GRADIENTS = [
  "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", // Indigo/Purple
  "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)", // Emerald/Green
  "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)", // Rose/Pink
  "linear-gradient(135deg, #f6d365 0%, #fda085 100%)", // Sunset Orange
  "linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)", // Aqua Blue
  "linear-gradient(135deg, #ff0844 0%, #ffb199 100%)"  // Vibrant Coral
];

export const AVATAR_EMOJIS = [
  "👤", "👩‍💻", "👨‍💻", "🎨", "📷", "❤️", "🏢", "🎓", "🌟", 
  "🍕", "✈️", "☕", "⚽", "🐶", "🐱", "🎧", "🎮", "📚"
];

export const CATEGORIES = ["Work", "Family", "Friends", "School", "Other"];
