import {
  Zap, Shield, BarChart3, Globe, Code2, Palette, Cloud, Lock,
  Rocket, Heart, Users, Award, TrendingUp, Clock,
  type LucideIcon as _LucideIcon,
} from 'lucide-react';
import type {
  Feature, PricingPlan, Testimonial, FAQItem, TeamMember,
  TimelineEvent, Product, GalleryItem, Stat, NavItem,
  ActivityItem, ChartDataPoint, TaskItem, ServerStatus,
} from '../types';

export const navItems: NavItem[] = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Gallery', href: '#gallery' },
  {
    label: 'Resources', href: '#resources',
    children: [
      { label: 'Documentation', href: '#docs', icon: Code2 },
      { label: 'Blog', href: '#blog', icon: Globe },
      { label: 'API Reference', href: '#api', icon: Cloud },
      { label: 'Community', href: '#community', icon: Users },
    ],
  },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
];

export const features: Feature[] = [
  { icon: Zap, title: 'Lightning Fast', description: 'Optimized for speed with edge rendering and smart caching.', color: '#f59e0b' },
  { icon: Shield, title: 'Secure by Default', description: 'Enterprise-grade security with end-to-end encryption.', color: '#10b981' },
  { icon: BarChart3, title: 'Deep Analytics', description: 'Real-time insights with customizable dashboards.', color: '#6366f1' },
  { icon: Globe, title: 'Global CDN', description: 'Deployed across 200+ edge locations worldwide.', color: '#06b6d4' },
  { icon: Code2, title: 'Developer First', description: 'Clean APIs, comprehensive SDKs, and great docs.', color: '#8b5cf6' },
  { icon: Palette, title: 'Beautiful UI', description: 'Pixel-perfect components with smooth animations.', color: '#ec4899' },
  { icon: Cloud, title: 'Cloud Native', description: 'Auto-scaling infrastructure that grows with you.', color: '#0ea5e9' },
  { icon: Lock, title: 'Compliance Ready', description: 'SOC2, GDPR, and HIPAA compliant out of the box.', color: '#ef4444' },
];

export const pricingPlans: PricingPlan[] = [
  { name: 'Starter', price: 19, yearlyPrice: 190, features: ['5 Projects', '10K API calls/mo', 'Community support', 'Basic analytics', '1GB storage'], recommended: false, icon: Rocket },
  { name: 'Pro', price: 49, yearlyPrice: 490, features: ['Unlimited projects', '1M API calls/mo', 'Priority support', 'Advanced analytics', '50GB storage', 'Custom domains', 'Team collaboration'], recommended: true, icon: Zap },
  { name: 'Enterprise', price: 199, yearlyPrice: 1990, features: ['Everything in Pro', 'Unlimited API calls', 'Dedicated support', 'SLA guarantee', 'Unlimited storage', 'SSO & SAML', 'Audit logs', 'Custom integrations'], recommended: false, icon: Award },
];

export const testimonials: Testimonial[] = [
  { name: 'Sarah Chen', role: 'CTO, TechFlow', avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop', rating: 5, text: 'This platform transformed our development workflow. The speed and reliability are unmatched in the industry.' },
  { name: 'Marcus Johnson', role: 'Lead Dev, StartupX', avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop', rating: 5, text: 'We migrated from three different tools to this single platform. Our productivity has tripled.' },
  { name: 'Elena Rodriguez', role: 'PM, InnovateLab', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop', rating: 4, text: 'The analytics dashboard alone is worth the price. Real-time insights that actually help us make decisions.' },
  { name: 'David Kim', role: 'Founder, DevHub', avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop', rating: 5, text: 'Best developer experience I have had in 15 years of building products. The API is a joy to work with.' },
  { name: 'Aisha Patel', role: 'VP Eng, CloudCo', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop', rating: 5, text: 'The security features gave our compliance team peace of mind. Setup took minutes, not weeks.' },
  { name: 'Tom Wilson', role: 'Architect, ScaleUp', avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop', rating: 4, text: 'The global CDN performance is incredible. Our users worldwide see sub-100ms response times.' },
];

export const faqItems: FAQItem[] = [
  { question: 'What is included in the free trial?', answer: 'Every plan comes with a 14-day free trial with full access to all features. No credit card required to start. You can upgrade, downgrade, or cancel at any time.' },
  { question: 'Can I switch plans later?', answer: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately and we prorate the billing difference automatically.' },
  { question: 'Do you offer discounts for startups?', answer: 'We offer 50% off for qualifying early-stage startups (under 10 employees and less than $5M funding). Contact our sales team for details.' },
  { question: 'Is my data secure?', answer: 'Absolutely. We use end-to-end encryption, SOC2 Type II compliance, and offer SSO/SAML on Enterprise plans. Your data is never shared with third parties.' },
  { question: 'What kind of support do you provide?', answer: 'Starter plans get community support. Pro plans include priority email support with 4-hour response times. Enterprise plans get a dedicated account manager and 24/7 phone support.' },
  { question: 'Can I export my data?', answer: 'Yes, you can export all your data at any time in JSON, CSV, or XML format. We believe in data portability and never lock you in.' },
];

export const teamMembers: TeamMember[] = [
  { name: 'Alex Morgan', role: 'CEO & Co-founder', avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', socials: { twitter: '#', github: '#', linkedin: '#' } },
  { name: 'Jordan Lee', role: 'CTO & Co-founder', avatar: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', socials: { twitter: '#', github: '#' } },
  { name: 'Sam Taylor', role: 'Head of Design', avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', socials: { twitter: '#', linkedin: '#' } },
  { name: 'Casey Brooks', role: 'Lead Engineer', avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', socials: { github: '#', linkedin: '#' } },
  { name: 'Riley Clark', role: 'Product Manager', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', socials: { twitter: '#', linkedin: '#' } },
  { name: 'Morgan Davis', role: 'DevRel Lead', avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', socials: { twitter: '#', github: '#' } },
];

export const timelineEvents: TimelineEvent[] = [
  { year: '2021', title: 'Founded', description: 'Started with a vision to simplify developer workflows.', icon: Rocket },
  { year: '2022', title: 'First Launch', description: 'Released our MVP to 500 beta users with overwhelming positive feedback.', icon: Zap },
  { year: '2023', title: 'Series A', description: 'Raised $15M to expand our team and build out the platform.', icon: TrendingUp },
  { year: '2024', title: 'Global Scale', description: 'Deployed across 200+ edge locations serving millions of requests daily.', icon: Globe },
  { year: '2025', title: 'Enterprise Ready', description: 'Achieved SOC2 compliance and launched our Enterprise tier.', icon: Award },
  { year: '2026', title: 'AI Integration', description: 'Launched AI-powered analytics and smart automation features.', icon: Heart },
];

export const products: Product[] = [
  { id: 1, name: 'Wireless Headphones', price: 199, category: 'Audio', image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop', rating: 5 },
  { id: 2, name: 'Smart Watch Pro', price: 299, category: 'Wearables', image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop', rating: 4 },
  { id: 3, name: 'Mechanical Keyboard', price: 149, category: 'Accessories', image: 'https://images.pexels.com/photos/1772123/pexels-photo-1772123.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop', rating: 5 },
  { id: 4, name: '4K Webcam', price: 129, category: 'Accessories', image: 'https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop', rating: 4 },
  { id: 5, name: 'Portable Speaker', price: 89, category: 'Audio', image: 'https://images.pexels.com/photos/1279107/pexels-photo-1279107.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop', rating: 5 },
  { id: 6, name: 'Fitness Tracker', price: 79, category: 'Wearables', image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop', rating: 3 },
  { id: 7, name: 'USB-C Hub', price: 59, category: 'Accessories', image: 'https://images.pexels.com/photos/207880/pexels-photo-207880.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop', rating: 4 },
  { id: 8, name: 'Studio Microphone', price: 249, category: 'Audio', image: 'https://images.pexels.com/photos/4709822/pexels-photo-4709822.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop', rating: 5 },
];

export const galleryItems: GalleryItem[] = [
  { id: 1, title: 'Mountain Vista', category: 'Nature', image: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop' },
  { id: 2, title: 'Urban Architecture', category: 'Architecture', image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop' },
  { id: 3, title: 'Ocean Waves', category: 'Nature', image: 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop' },
  { id: 4, title: 'Modern Interior', category: 'Architecture', image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop' },
  { id: 5, title: 'Portrait Study', category: 'People', image: 'https://images.pexels.com/photos/1758144/pexels-photo-1758144.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop' },
  { id: 6, title: 'Forest Path', category: 'Nature', image: 'https://images.pexels.com/photos/1059120/pexels-photo-1059120.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop' },
  { id: 7, title: 'City Lights', category: 'Architecture', image: 'https://images.pexels.com/photos/3225531/pexels-photo-3225531.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop' },
  { id: 8, title: 'Coffee Shop', category: 'People', image: 'https://images.pexels.com/photos/1813466/pexels-photo-1813466.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop' },
  { id: 9, title: 'Desert Dunes', category: 'Nature', image: 'https://images.pexels.com/photos/3354590/pexels-photo-3354590.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop' },
  { id: 10, title: 'Tech Workspace', category: 'People', image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop' },
  { id: 11, title: 'Glass Tower', category: 'Architecture', image: 'https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop' },
  { id: 12, title: 'Studio Setup', category: 'People', image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop' },
];

export const stats: Stat[] = [
  { label: 'Active Users', value: 284000, suffix: '+', icon: Users },
  { label: 'API Calls / Day', value: 48, suffix: 'M', icon: Zap },
  { label: 'Uptime', value: 99.99, suffix: '%', icon: Clock },
  { label: 'Countries', value: 142, suffix: '', icon: Globe },
];

export const galleryCategories = ['All', 'Nature', 'Architecture', 'People'];
export const productCategories = ['All', 'Audio', 'Wearables', 'Accessories'];

export const activityFeed: ActivityItem[] = [
  { id: 1, user: 'Sarah Chen', action: 'deployed v2.4.1 to production', time: '2 min ago', avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', type: 'deploy' },
  { id: 2, user: 'Marcus Johnson', action: 'commented on PR #842', time: '12 min ago', avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', type: 'comment' },
  { id: 3, user: 'Elena Rodriguez', action: 'merged feature/auth-flow', time: '34 min ago', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', type: 'merge' },
  { id: 4, user: 'System', action: 'CPU usage spiked on us-east-1', time: '1 hr ago', avatar: '', type: 'alert' },
  { id: 5, user: 'David Kim', action: 'created new project "Atlas"', time: '2 hr ago', avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', type: 'create' },
  { id: 6, user: 'Aisha Patel', action: 'deployed v2.4.0 to staging', time: '3 hr ago', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', type: 'deploy' },
];

export const revenueData: ChartDataPoint[] = [
  { label: 'Jan', value: 32 }, { label: 'Feb', value: 45 }, { label: 'Mar', value: 38 },
  { label: 'Apr', value: 52 }, { label: 'May', value: 68 }, { label: 'Jun', value: 61 },
  { label: 'Jul', value: 75 }, { label: 'Aug', value: 82 }, { label: 'Sep', value: 71 },
  { label: 'Oct', value: 89 }, { label: 'Nov', value: 95 }, { label: 'Dec', value: 112 },
];

export const trafficData: ChartDataPoint[] = [
  { label: 'Mon', value: 240 }, { label: 'Tue', value: 312 }, { label: 'Wed', value: 287 },
  { label: 'Thu', value: 356 }, { label: 'Fri', value: 401 }, { label: 'Sat', value: 198 }, { label: 'Sun', value: 165 },
];

export const donutData = [
  { label: 'Desktop', value: 48, color: '#6366f1' },
  { label: 'Mobile', value: 32, color: '#8b5cf6' },
  { label: 'Tablet', value: 14, color: '#06b6d4' },
  { label: 'Other', value: 6, color: '#ec4899' },
];

export const taskList: TaskItem[] = [
  { id: 1, title: 'Review Q3 analytics report', done: false, priority: 'high', due: 'Today' },
  { id: 2, title: 'Update API documentation', done: false, priority: 'medium', due: 'Tomorrow' },
  { id: 3, title: 'Fix login redirect bug', done: true, priority: 'high', due: 'Yesterday' },
  { id: 4, title: 'Design new onboarding flow', done: false, priority: 'low', due: 'Next week' },
  { id: 5, title: 'Migrate database to v2', done: false, priority: 'medium', due: 'Friday' },
  { id: 6, title: 'Set up CI/CD pipeline', done: true, priority: 'high', due: 'Done' },
];

export const serverStatuses: ServerStatus[] = [
  { name: 'us-east-1', status: 'online', latency: 24, region: 'Virginia' },
  { name: 'us-west-2', status: 'online', latency: 38, region: 'Oregon' },
  { name: 'eu-central-1', status: 'online', latency: 52, region: 'Frankfurt' },
  { name: 'ap-southeast-1', status: 'degraded', latency: 187, region: 'Singapore' },
  { name: 'sa-east-1', status: 'online', latency: 71, region: 'São Paulo' },
  { name: 'ca-central-1', status: 'offline', latency: 0, region: 'Toronto' },
];
