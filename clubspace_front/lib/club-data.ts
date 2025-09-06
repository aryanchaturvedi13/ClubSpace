export interface ClubMember {
  id: number
  name: string
  role: string
  year: string
  course: string
  image?: string
}

export interface ClubEvent {
  id: number
  title: string
  description: string
  date: string
  time: string
  location: string
  type: "upcoming" | "past"
  registrationRequired?: boolean
}

export interface Club {
  id: number
  name: string
  slug: string
  description: string
  longDescription: string
  category: string
  memberCount: number
  foundedYear: number
  meetingSchedule: string
  contactEmail: string
  socialLinks: {
    instagram?: string
    facebook?: string
    twitter?: string
  }
  coverImage: string
  logo: string
  colors: {
    primary: string
    secondary: string
    gradient: string
  }
  members: ClubMember[]
  events: ClubEvent[]
  achievements: string[]
  requirements: string[]
}

export const clubsData: Club[] = [
  {
    id: 1,
    name: "Dramatics Club",
    slug: "dramatics",
    description: "Express yourself through the art of theater and performance",
    longDescription:
      "The Dramatics Club is a vibrant community of storytellers, actors, and theater enthusiasts. We believe in the power of performance to inspire, educate, and entertain. Our club provides a platform for students to explore various aspects of theater including acting, directing, scriptwriting, and stage production.",
    category: "Arts & Culture",
    memberCount: 34,
    foundedYear: 2018,
    meetingSchedule: "Every Tuesday & Thursday, 5:00 PM",
    contactEmail: "dramatics@college.edu",
    socialLinks: {
      instagram: "@dramatics_club",
      facebook: "DramaticsClubOfficial",
    },
    coverImage: "/dramatic-theater-stage.png",
    logo: "/theater-masks-logo.jpg",
    colors: {
      primary: "from-purple-600 to-pink-600",
      secondary: "from-purple-100 to-pink-100",
      gradient: "bg-gradient-to-r from-purple-600 to-pink-600",
    },
    members: [
      { id: 1, name: "Sarah Johnson", role: "President", year: "3rd Year", course: "English Literature" },
      { id: 2, name: "Michael Chen", role: "Vice President", year: "2nd Year", course: "Theater Arts" },
      { id: 3, name: "Emma Wilson", role: "Secretary", year: "3rd Year", course: "Communications" },
      { id: 4, name: "David Rodriguez", role: "Director", year: "4th Year", course: "Film Studies" },
    ],
    events: [
      {
        id: 1,
        title: "Annual Theater Festival",
        description: "Our biggest event featuring multiple performances and workshops",
        date: "2024-03-15",
        time: "6:00 PM",
        location: "Main Auditorium",
        type: "upcoming",
        registrationRequired: true,
      },
      {
        id: 2,
        title: "Improv Workshop",
        description: "Learn the basics of improvisational theater",
        date: "2024-02-20",
        time: "4:00 PM",
        location: "Drama Room",
        type: "upcoming",
      },
    ],
    achievements: [
      "Winner - Inter-College Drama Competition 2023",
      "Best Original Script Award 2022",
      "Outstanding Performance in Regional Festival",
    ],
    requirements: [
      "Passion for theater and performance",
      "Commitment to regular rehearsals",
      "Willingness to participate in productions",
    ],
  },
  {
    id: 2,
    name: "Dance Club",
    slug: "dance",
    description: "Move to the rhythm and express yourself through dance",
    longDescription:
      "The Dance Club celebrates the art of movement and rhythm. We welcome dancers of all skill levels and styles, from classical to contemporary, hip-hop to traditional folk dances. Our club focuses on technique, creativity, and the joy of dancing together as a community.",
    category: "Arts & Culture",
    memberCount: 47,
    foundedYear: 2017,
    meetingSchedule: "Monday, Wednesday, Friday - 4:00 PM",
    contactEmail: "dance@college.edu",
    socialLinks: {
      instagram: "@dance_club_official",
      facebook: "CollegeDanceClub",
    },
    coverImage: "/placeholder-8p5ut.png",
    logo: "/dancing-figure-silhouette-logo.jpg",
    colors: {
      primary: "from-pink-500 to-rose-500",
      secondary: "from-pink-100 to-rose-100",
      gradient: "bg-gradient-to-r from-pink-500 to-rose-500",
    },
    members: [
      { id: 1, name: "Priya Sharma", role: "Captain", year: "3rd Year", course: "Performing Arts" },
      { id: 2, name: "Alex Thompson", role: "Vice Captain", year: "2nd Year", course: "Music" },
      { id: 3, name: "Maya Patel", role: "Choreographer", year: "4th Year", course: "Dance Studies" },
      { id: 4, name: "Jordan Lee", role: "Treasurer", year: "2nd Year", course: "Business" },
    ],
    events: [
      {
        id: 1,
        title: "Dance Battle Championship",
        description: "Compete in various dance styles and win exciting prizes",
        date: "2024-02-28",
        time: "7:00 PM",
        location: "Sports Complex",
        type: "upcoming",
        registrationRequired: true,
      },
      {
        id: 2,
        title: "Cultural Night Performance",
        description: "Showcase traditional and modern dance forms",
        date: "2024-03-10",
        time: "6:30 PM",
        location: "Main Auditorium",
        type: "upcoming",
      },
    ],
    achievements: [
      "1st Place - National College Dance Competition 2023",
      "Best Choreography Award - Regional Festival",
      "Outstanding Cultural Performance 2022",
    ],
    requirements: [
      "Basic dance experience (any style)",
      "Regular attendance at practice sessions",
      "Enthusiasm for learning and performing",
    ],
  },
  {
    id: 3,
    name: "Music Club",
    slug: "music",
    description: "Create harmony and share your musical passion",
    longDescription:
      "The Music Club is a haven for musicians, singers, and music lovers. Whether you play an instrument, love to sing, or simply appreciate good music, our club offers opportunities to perform, collaborate, and grow as musicians. We organize concerts, jam sessions, and music appreciation events.",
    category: "Arts & Culture",
    memberCount: 52,
    foundedYear: 2016,
    meetingSchedule: "Tuesday & Thursday, 6:00 PM",
    contactEmail: "music@college.edu",
    socialLinks: {
      instagram: "@music_club_beats",
      facebook: "CollegeMusicClub",
    },
    coverImage: "/musicians-performing-with-instruments-on-stage.jpg",
    logo: "/musical-note-treble-clef-logo.jpg",
    colors: {
      primary: "from-blue-600 to-indigo-600",
      secondary: "from-blue-100 to-indigo-100",
      gradient: "bg-gradient-to-r from-blue-600 to-indigo-600",
    },
    members: [
      { id: 1, name: "Ryan Martinez", role: "Band Leader", year: "4th Year", course: "Music Production" },
      { id: 2, name: "Sophie Chen", role: "Vocalist", year: "3rd Year", course: "Music Theory" },
      { id: 3, name: "Jake Williams", role: "Guitarist", year: "2nd Year", course: "Audio Engineering" },
      { id: 4, name: "Aria Singh", role: "Event Coordinator", year: "3rd Year", course: "Music Business" },
    ],
    events: [
      {
        id: 1,
        title: "Open Mic Night",
        description: "Showcase your musical talents in a supportive environment",
        date: "2024-02-25",
        time: "7:30 PM",
        location: "Student Center",
        type: "upcoming",
      },
      {
        id: 2,
        title: "Spring Concert",
        description: "Annual concert featuring club members and guest artists",
        date: "2024-04-05",
        time: "8:00 PM",
        location: "Main Auditorium",
        type: "upcoming",
        registrationRequired: true,
      },
    ],
    achievements: [
      "Best College Band - State Music Festival 2023",
      "Outstanding Musical Performance Award",
      "Successful charity concert raising $5000",
    ],
    requirements: [
      "Musical interest or experience",
      "Own instrument (or willingness to learn)",
      "Commitment to group rehearsals",
    ],
  },
  {
    id: 4,
    name: "Sports Club",
    slug: "sports",
    description: "Stay active, compete, and build team spirit",
    longDescription:
      "The Sports Club promotes physical fitness, healthy competition, and team spirit. We organize various sporting events, tournaments, and fitness activities. Whether you're a seasoned athlete or just starting your fitness journey, our club welcomes everyone who wants to stay active and have fun.",
    category: "Sports & Fitness",
    memberCount: 68,
    foundedYear: 2015,
    meetingSchedule: "Daily training sessions, 5:30 AM & 6:00 PM",
    contactEmail: "sports@college.edu",
    socialLinks: {
      instagram: "@sports_club_champions",
      facebook: "CollegeSportsClub",
    },
    coverImage: "/athletes-playing-various-sports-on-field.jpg",
    logo: "/sports-equipment-logo-with-ball-and-trophy.jpg",
    colors: {
      primary: "from-green-600 to-emerald-600",
      secondary: "from-green-100 to-emerald-100",
      gradient: "bg-gradient-to-r from-green-600 to-emerald-600",
    },
    members: [
      { id: 1, name: "Marcus Johnson", role: "Captain", year: "4th Year", course: "Sports Science" },
      { id: 2, name: "Lisa Zhang", role: "Vice Captain", year: "3rd Year", course: "Kinesiology" },
      { id: 3, name: "Carlos Rodriguez", role: "Fitness Coordinator", year: "3rd Year", course: "Physical Education" },
      { id: 4, name: "Aisha Patel", role: "Event Manager", year: "2nd Year", course: "Sports Management" },
    ],
    events: [
      {
        id: 1,
        title: "Inter-College Basketball Tournament",
        description: "Compete against other colleges in an exciting basketball tournament",
        date: "2024-03-08",
        time: "9:00 AM",
        location: "Sports Complex",
        type: "upcoming",
        registrationRequired: true,
      },
      {
        id: 2,
        title: "Annual Sports Day",
        description: "Multiple sporting events and competitions for all skill levels",
        date: "2024-03-22",
        time: "8:00 AM",
        location: "Main Ground",
        type: "upcoming",
      },
    ],
    achievements: [
      "Champions - Inter-College Football League 2023",
      "Best Sports Club Award - Regional Competition",
      "Outstanding Athletic Performance Recognition",
    ],
    requirements: [
      "Interest in sports and fitness",
      "Medical clearance for physical activities",
      "Commitment to training schedules",
    ],
  },
  {
    id: 5,
    name: "Tech Club",
    slug: "tech",
    description: "Innovate, code, and shape the future with technology",
    longDescription:
      "The Tech Club is a community of technology enthusiasts, programmers, and innovators. We explore cutting-edge technologies, work on exciting projects, and participate in hackathons and coding competitions. Our club is perfect for anyone interested in software development, AI, robotics, or any aspect of technology.",
    category: "Technology",
    memberCount: 89,
    foundedYear: 2019,
    meetingSchedule: "Wednesday & Saturday, 3:00 PM",
    contactEmail: "tech@college.edu",
    socialLinks: {
      instagram: "@tech_club_innovators",
      facebook: "CollegeTechClub",
    },
    coverImage: "/programmers-coding-on-computers-with-futuristic-te.jpg",
    logo: "/circuit-board-tech-logo-with-binary-code.jpg",
    colors: {
      primary: "from-cyan-600 to-blue-600",
      secondary: "from-cyan-100 to-blue-100",
      gradient: "bg-gradient-to-r from-cyan-600 to-blue-600",
    },
    members: [
      { id: 1, name: "Alex Kim", role: "President", year: "4th Year", course: "Computer Science" },
      { id: 2, name: "Samantha Davis", role: "Vice President", year: "3rd Year", course: "Software Engineering" },
      { id: 3, name: "Raj Patel", role: "Project Lead", year: "3rd Year", course: "Information Technology" },
      { id: 4, name: "Emily Foster", role: "Workshop Coordinator", year: "2nd Year", course: "Data Science" },
    ],
    events: [
      {
        id: 1,
        title: "48-Hour Hackathon",
        description: "Build innovative solutions to real-world problems",
        date: "2024-03-01",
        time: "6:00 PM",
        location: "Computer Lab",
        type: "upcoming",
        registrationRequired: true,
      },
      {
        id: 2,
        title: "AI Workshop Series",
        description: "Learn about artificial intelligence and machine learning",
        date: "2024-02-28",
        time: "4:00 PM",
        location: "Tech Center",
        type: "upcoming",
      },
    ],
    achievements: [
      "1st Place - National Hackathon Championship 2023",
      "Best Innovation Award - Tech Fest 2022",
      "Outstanding Project Recognition - State Competition",
    ],
    requirements: [
      "Basic programming knowledge (any language)",
      "Laptop with development environment",
      "Enthusiasm for learning new technologies",
    ],
  },
]

export function getClubBySlug(slug: string): Club | undefined {
  return clubsData.find((club) => club.slug === slug)
}

export function getAllClubs(): Club[] {
  return clubsData
}
