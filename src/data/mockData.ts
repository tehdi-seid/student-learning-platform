import {
  BookOpen,
  BarChart3,
  Users,
  Award,
  Clock,
  CheckCircle2,
  PlayCircle,
  LayoutDashboard,
  Library,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavLink {
  label: string;
  href: string;
}
export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}
export interface Course {
  id: number;
  title: string;
  instructor: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  lessons: number;
  hours: number;
  rating: number;
}
export interface EnrolledCourse {
  id: number;
  title: string;
  instructor: string;
  progress: number;
  completedLessons: number;
  totalLessons: number;
}
export interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
}
export interface Stat {
  id: number;
  label: string;
  value: string;
  helper: string;
  icon: LucideIcon;
}
export interface Activity {
  id: number;
  title: string;
  description: string;
  time: string;
  icon: LucideIcon;
}
export interface Lesson {
  id: number;
  title: string;
  course: string;
  date: string;
  time: string;
  duration: string;
}
export interface SidebarItem {
  id: number;
  label: string;
  href: string;
  icon: LucideIcon;
  active?: boolean;
}
export interface FooterColumn {
  title: string;
  links: string[];
}
export interface Student {
  name: string;
  email: string;
  initials: string;
  track: string;
}

export const navLinks: NavLink[] = [
  { label: "Features", href: "#features" },
  { label: "Courses", href: "#courses" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Dashboard", href: "#dashboard" },
];

export const features: Feature[] = [
  {
    id: 1,
    title: "Expert-led courses",
    description:
      "Learn from working engineers and designers with real project experience.",
    icon: BookOpen,
  },
  {
    id: 2,
    title: "Track your progress",
    description:
      "See completed lessons, hours learned and what to study next at a glance.",
    icon: BarChart3,
  },
  {
    id: 3,
    title: "Learn with a community",
    description:
      "Ask questions, share projects and get feedback from other learners.",
    icon: Users,
  },
  {
    id: 4,
    title: "Earn certificates",
    description:
      "Finish a course and get a certificate you can add to your portfolio.",
    icon: Award,
  },
];

export const popularCourses: Course[] = [
  {
    id: 1,
    title: "React Fundamentals",
    instructor: "Sara Bekele",
    category: "Frontend",
    level: "Beginner",
    lessons: 32,
    hours: 12,
    rating: 4.8,
  },
  {
    id: 2,
    title: "TypeScript for React Developers",
    instructor: "Daniel Tesfaye",
    category: "Frontend",
    level: "Intermediate",
    lessons: 28,
    hours: 10,
    rating: 4.7,
  },
  {
    id: 3,
    title: "Node.js and REST APIs",
    instructor: "Hana Girma",
    category: "Backend",
    level: "Intermediate",
    lessons: 40,
    hours: 16,
    rating: 4.9,
  },
  {
    id: 4,
    title: "UI Design with Tailwind CSS",
    instructor: "Marta Alemu",
    category: "Design",
    level: "Beginner",
    lessons: 24,
    hours: 8,
    rating: 4.6,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Liya Mekonnen",
    role: "Junior Frontend Developer",
    quote:
      "The step-by-step lessons and progress tracking kept me consistent. I built my first React app in two weeks.",
  },
  {
    id: 2,
    name: "Abel Haile",
    role: "Computer Science Student",
    quote:
      "Courses are short, practical and well organized. The dashboard always shows me what to do next.",
  },
  {
    id: 3,
    name: "Selam Yohannes",
    role: "Career Switcher",
    quote:
      "I moved from accounting to web development with the structured learning paths here.",
  },
];

export const student: Student = {
  name: "Kebede Alemu",
  email: "kebede@example.com",
  initials: "KA",
  track: "Full-Stack Track",
};

export const sidebarItems: SidebarItem[] = [
  {
    id: 1,
    label: "Overview",
    href: "#overview",
    icon: LayoutDashboard,
    active: true,
  },
  { id: 2, label: "My Courses", href: "#my-courses", icon: BookOpen },
  { id: 3, label: "Resources", href: "#resources", icon: Library },
  { id: 4, label: "Settings", href: "#settings", icon: Settings },
];

export const stats: Stat[] = [
  {
    id: 1,
    label: "Total courses",
    value: "6",
    helper: "2 in progress",
    icon: BookOpen,
  },
  {
    id: 2,
    label: "Completed courses",
    value: "3",
    helper: "Certificates earned: 3",
    icon: CheckCircle2,
  },
  {
    id: 3,
    label: "Learning hours",
    value: "48h",
    helper: "6h this week",
    icon: Clock,
  },
];

export const enrolledCourses: EnrolledCourse[] = [
  {
    id: 1,
    title: "React Fundamentals",
    instructor: "Sara Bekele",
    progress: 85,
    completedLessons: 27,
    totalLessons: 32,
  },
  {
    id: 2,
    title: "TypeScript for React Developers",
    instructor: "Daniel Tesfaye",
    progress: 60,
    completedLessons: 17,
    totalLessons: 28,
  },
  {
    id: 3,
    title: "Node.js and REST APIs",
    instructor: "Hana Girma",
    progress: 35,
    completedLessons: 14,
    totalLessons: 40,
  },
  {
    id: 4,
    title: "UI Design with Tailwind CSS",
    instructor: "Marta Alemu",
    progress: 100,
    completedLessons: 24,
    totalLessons: 24,
  },
];

export const activities: Activity[] = [
  {
    id: 1,
    title: "Completed lesson",
    description: "Props and component composition",
    time: "2 hours ago",
    icon: CheckCircle2,
  },
  {
    id: 2,
    title: "Started lesson",
    description: "Generics in TypeScript",
    time: "Yesterday",
    icon: PlayCircle,
  },
  {
    id: 3,
    title: "Earned certificate",
    description: "UI Design with Tailwind CSS",
    time: "2 days ago",
    icon: Award,
  },
  {
    id: 4,
    title: "Joined discussion",
    description: "Question about REST route naming",
    time: "3 days ago",
    icon: Users,
  },
  {
    id: 5,
    title: "Completed quiz",
    description: "React hooks overview: 9/10",
    time: "4 days ago",
    icon: CheckCircle2,
  },
  {
    id: 6,
    title: "Started course",
    description: "Node.js and REST APIs",
    time: "1 week ago",
    icon: PlayCircle,
  },
];

export const upcomingLessons: Lesson[] = [
  {
    id: 1,
    title: "Rendering lists with map()",
    course: "React Fundamentals",
    date: "Fri, Dec 4",
    time: "10:00 AM",
    duration: "35 min",
  },
  {
    id: 2,
    title: "Utility types",
    course: "TypeScript for React Developers",
    date: "Sat, Dec 5",
    time: "2:00 PM",
    duration: "45 min",
  },
  {
    id: 3,
    title: "Express middleware",
    course: "Node.js and REST APIs",
    date: "Mon, Dec 7",
    time: "9:00 AM",
    duration: "40 min",
  },
];

export const footerColumns: FooterColumn[] = [
  {
    title: "Platform",
    links: ["Courses", "Learning paths", "Certificates", "Pricing"],
  },
  { title: "Company", links: ["About us", "Careers", "Blog", "Contact"] },
  {
    title: "Support",
    links: ["Help center", "Community", "Privacy policy", "Terms of service"],
  },
];
