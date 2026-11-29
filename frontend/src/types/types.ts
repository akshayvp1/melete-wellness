// src/types/types.ts

import { LucideIcon } from "lucide-react";

export interface Consultant {
  id: string;
  name: string;
  qualification: string;
  expertise: string[];
  languages: string[];
  counsellingTypes: string[];
  experience: number;
  location: string;
  image: string;
  bio: string;
  email: string;
  phone: string;
  specialization: string;
  rating: number;
  sessions: number;
  isBlocked: boolean;
  isVerified?: boolean;
  createdAt?: string;
}

export interface Certificate {
  recipientName: string;
  certificateTitle: string;
  issueDate: string;
  issuer: string;
  certificateImage?: string;
  certificateUrl?: string;
}

export interface TherapyImprovement {
  title: string;
  desc: string;
  icon: string;
  bgImage: string;
}

export interface Book {
  title: string;
  desc: string;
  image: string;
}

export interface NavItem {
  name: string;
  items?: string[];
  href?: string;
}

export interface FormData {
  name: string;
  email: string;
  message: string;
}

export interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export interface FeatureItem {
  text: string;
}

export interface ReasonItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface SpecialtyItem {
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
}