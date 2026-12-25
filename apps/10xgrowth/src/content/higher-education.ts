import { BookOpen, Building2, FlaskConical, GraduationCap, Star, Target, Users } from "lucide-react";
import type { FitPair, IconCard, PageMeta } from "./types";

export const higherEdMeta: PageMeta = {
  title: "Higher Education: Support for Faculty and Leaders | 10xGrowth",
  description:
    "10xGrowth works with universities and colleges in India on faculty development, curriculum, research and partnerships, led by Prof. David Wittenberg.",
  path: "/vertical/Higher-Education",
};

export const higherEdHero = {
  h1: "Taking higher education institutions to the next level",
  sub: "We work beside your administration and faculty to produce work-ready graduates, equip future leaders, put students at the centre and carry out research that matters.",
};

export const higherEdContext = {
  heading: "Indian higher education at a crossroads",
  items: [
    "The sector has made great strides since independence, and still has far to go before it takes its rightful place among global leaders.",
    "NEP 2020 set noble goals. Putting them into practice is unfinished work.",
    "Artificial intelligence has already disrupted education, and a bigger impact is on its way.",
    "Institutions are caught between the demands of parents, students, faculty, employers and the government.",
  ],
  vision: "At 10xGrowth, we envision Indian higher education as the envy of the entire world.",
};

export const higherEdFit: { heading: string; pairs: FitPair[] } = {
  heading: "Change that your own people lead",
  pairs: [
    { bring: "Your faculty and their subjects", add: "Workshops, curriculum design and better ways to assess" },
    { bring: "Your administration and its goals", add: "Programme design, admissions policy and international tie-ups" },
    { bring: "Your alumni, industry and government contacts", add: "A plan for working with each of them" },
  ],
};

export const higherEdGoals: { heading: string; items: IconCard[] } = {
  heading: "What a world-class institution has to do",
  items: [
    {
      title: "Equip the next generation of leaders",
      icon: Star,
      line: "Give students real opportunities to lead, and expect them to conduct themselves with moral excellence. They'll need both as they lead India's growth.",
    },
    {
      title: "Produce work-ready graduates",
      icon: Target,
      line: "Teach the hard and soft skills people need on their first day at work. That means real problems, self-managed teams and output of a professional standard.",
    },
    {
      title: "Put students at the centre",
      icon: BookOpen,
      line: "Move beyond the centuries-old model where students passively receive a teacher's knowledge.",
    },
    {
      title: "Carry out high-impact research",
      icon: FlaskConical,
      line: "Move beyond research that is never cited. Where universities produce valuable breakthroughs, governments and companies invest billions.",
    },
  ],
};

export const higherEdServices = {
  heading: "Four areas where we can help",
  intro: "How far an institution moves depends on how willing its people are to embrace change. We support that change, and the leaders behind it, in four ways.",
  items: [
    { title: "In the administration", icon: Building2, points: ["Programme design and development", "Admissions policies and procedures", "International tie-ups"] },
    { title: "In the classroom", icon: GraduationCap, points: ["Faculty development workshops", "Curriculum design and planning", "Assessment methods and instruments"] },
    { title: "In research", icon: FlaskConical, points: ["Planning and set-up", "Grant applications", "Commercial projects"] },
    { title: "Among stakeholders", icon: Users, points: ["Government relations", "Industry relations", "Alumni relations"] },
  ],
};

export const higherEdLead = {
  heading: "Led by Prof. David Wittenberg",
  bio: "David's career spans more than 50 years of management consulting, training and executive coaching for Reliance Industries, Tata Sons, Aditya Birla, SAIL, Nestlé, SAP, Cognizant, JCB, Mahindra and Accenture.",
  items: [
    "Founded University 4.0, which runs faculty development programmes",
    "Professor of Entrepreneurial Innovation at Atlas SkillTech University, Mumbai (2016 to 2025)",
    "Guest lecturer at universities on three continents",
    "Author of The Executive's Guide to Innovation",
    "Holds two patents, and has created four business solutions that each generated $1M+",
  ],
  email: "david@10xGrowth.com",
};

/** David's own words. Change them only with his say-so. */
export const higherEdQuotes = {
  heading: "In David's own words",
  items: [
    "No one learns anything by listening to a lecture.",
    "What students do at the university should be like what professionals do at the office.",
    "We must stop graduating parrots and monkeys.",
    "The five advanced thinking skills we must teach and assess are critical thinking, design thinking, computational thinking, systems thinking, and strategic thinking.",
    "If 40% correct is not acceptable in manufacturing, then 40% should not be a passing mark in academia.",
    "Your parents never write exams at work. If the only skill you demonstrate at the university is clearing exams, then you are not ready for work.",
  ],
};

export const higherEdWhatsapp = `https://wa.me/919820020753?text=${encodeURIComponent(
  "Hi, I'm interested in learning how 10xGrowth can help our Higher Education Institution. Could we schedule a conversation?",
)}`;

export const higherEdCta = {
  heading: "What would you change first at your institution?",
  body: "Talk it through with David in a free Discovery Meet, or send a message on WhatsApp.",
};
