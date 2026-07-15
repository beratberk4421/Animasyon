import type { LucideIcon } from 'lucide-react';

export interface Feature { icon: LucideIcon; title: string; description: string; color: string; }
export interface PricingPlan { name: string; price: number; yearlyPrice: number; features: string[]; recommended: boolean; icon: LucideIcon; }
export interface Testimonial { name: string; role: string; avatar: string; rating: number; text: string; }
export interface FAQItem { question: string; answer: string; }
export interface TeamMember { name: string; role: string; avatar: string; socials: { twitter?: string; github?: string; linkedin?: string; }; }
export interface TimelineEvent { year: string; title: string; description: string; icon: LucideIcon; }
export interface Product { id: number; name: string; price: number; category: string; image: string; rating: number; }
export interface GalleryItem { id: number; title: string; category: string; image: string; }
export interface Stat { label: string; value: number; suffix: string; icon: LucideIcon; }
export interface NavItem { label: string; href: string; children?: { label: string; href: string; icon: LucideIcon }[]; }
