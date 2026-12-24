'use client';

import { motion } from "framer-motion";
import Image from "next/image";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@platform/ui/components/button";
import { ArrowRight, Bot, Cloud, LayoutDashboard, PhoneCall } from "lucide-react";
import arnabImage from "@/assets/arnab.jpeg";
import { CONTACT_PHONE_HREF } from "@/content/shared";

const arnabWhatsappHref = `https://wa.me/${CONTACT_PHONE_HREF.replace("tel:+", "")}?text=${encodeURIComponent(
    "Hi 10xGrowth, I'd like to talk to Arnab Som.",
)}`;

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

const services = [
    {
        title: "AI Assistants & Search",
        icon: Bot,
        description: "AI assistants and agents, knowledge-base search (RAG) and document OCR that take repeat work off the team."
    },
    {
        title: "Voice & WhatsApp Automation",
        icon: PhoneCall,
        description: "Outbound AI calling, WhatsApp automation and connected workflows, with transcripts saved for later review."
    },
    {
        title: "Portals, Apps & Dashboards",
        icon: LayoutDashboard,
        description: "Web and mobile apps, B2B ordering portals, CRMs and admin dashboards, with the right view for each role."
    },
    {
        title: "Cloud, Integration & Care",
        icon: Cloud,
        description: "Cloud setup and migration, API and payment integrations, database design, performance tuning and support after launch."
    }
];

const builds = [
    {
        industry: "Financial services",
        title: "AI assistant and CRM in one portal",
        description: "Emails, meeting transcripts and voice uploads in one place, with speech-to-text and meeting summaries."
    },
    {
        industry: "Financial services",
        title: "AI outbound calling",
        description: "A system that calls customers, stores every transcript and gives staff a login-protected dashboard."
    },
    {
        industry: "Wholesale grocery",
        title: "B2B grocery portal",
        description: "Admin and wholesaler panels are live, with field-manager roles built in. The retailer storefront is in progress."
    },
    {
        industry: "Real estate",
        title: "Listings and lead desk",
        description: "A public listings site with filters, plus an admin panel to approve properties and track leads."
    }
];

export default function ArnabSom() {
    return (
        <div className="min-h-screen bg-background overflow-x-hidden selection:bg-[hsl(var(--blue-tech))/20]">
            <Navigation />

            {/* Hero Section */}
            <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="relative pt-32 pb-20 overflow-hidden"
            >
                <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden opacity-30">
                    <div className="absolute -top-[10%] -right-[10%] w-[40%] h-[40%] bg-[hsl(var(--blue-tech))/10] rounded-full blur-[100px]" />
                    <div className="absolute top-[40%] -left-[10%] w-[50%] h-[50%] bg-[hsl(var(--orange-action))/10] rounded-full blur-[100px]" />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-12">
                        <motion.div
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 0.8 }}
                            className="md:w-1/3 flex-shrink-0"
                        >
                            <div className="relative w-64 h-64 md:w-full md:h-auto md:aspect-square mx-auto rounded-full md:rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                                <Image
                                    src={arnabImage}
                                    alt="Arnab Som"
                                    fill
                                    className="object-cover object-top"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="md:w-2/3"
                        >
                            <h1 className="text-4xl md:text-6xl font-display font-bold mb-4 text-slate-900">
                                <span className="text-[hsl(var(--blue-tech))]">Arnab Som</span>
                            </h1>
                            <p className="text-xl text-[hsl(var(--blue-tech))] font-bold uppercase tracking-wider mb-4">
                                AI Forward Deployed Engineer
                            </p>
                            <p className="text-lg font-medium text-slate-900 mb-8">
                                AI assistants, automation and business apps, from first scope to launch and support.
                            </p>
                            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                                <p>
                                    Arnab Som turns ideas, and the processes that eat up a team&apos;s time, into software that works. As a Forward Deployed Engineer, Arnab works directly with the people who will use the product, from the first scope to launch and support.
                                </p>
                                <p>
                                    Arnab started as a freelance developer, has spent more than 4.5 years building web and mobile products with 20+ live deployments, and is the founder of CrispStack Digital, a software studio in Kolkata.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.section>

            {/* Areas of Expertise */}
            <section className="py-20 bg-slate-50 relative z-10 w-full overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-[hsl(var(--blue-tech))] opacity-[0.03] skew-x-[-12deg]" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4">
                            Areas of <span className="text-[hsl(var(--orange-action))]">Expertise</span>
                        </h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-[hsl(var(--orange-action))] to-[hsl(var(--blue-tech))] mx-auto rounded-full" />
                    </div>

                    <motion.div
                        variants={container}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-100px" }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto"
                    >
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                variants={item}
                                className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-lg border border-border hover:shadow-2xl hover:border-[hsl(var(--blue-tech))/30] transition-all duration-300"
                            >
                                <div className="h-2 bg-gradient-to-r from-[hsl(var(--blue-tech))] to-[hsl(var(--orange-action))]" />
                                <div className="p-8 flex-grow">
                                    <div className="w-14 h-14 bg-[hsl(var(--blue-tech))/10] rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[hsl(var(--blue-tech))/20] transition-colors">
                                        <service.icon className="text-[hsl(var(--blue-tech))]" size={28} />
                                    </div>
                                    <h3 className="text-2xl font-display font-bold text-slate-900 mb-2 group-hover:text-[hsl(var(--blue-tech))] transition-colors">
                                        {service.title}
                                    </h3>
                                    <div className="w-12 h-1 bg-[hsl(var(--blue-tech))] group-hover:w-24 transition-all duration-500 mb-4" />
                                    <p className="text-base text-muted-foreground leading-relaxed">{service.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Selected Work */}
            <section className="py-20 relative z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4">
                            Selected <span className="text-[hsl(var(--orange-action))]">Work</span>
                        </h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-[hsl(var(--orange-action))] to-[hsl(var(--blue-tech))] mx-auto rounded-full" />
                        <p className="mt-6 text-base text-muted-foreground">
                            Built through CrispStack Digital. Client names stay private.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
                        {builds.map((build) => (
                            <div key={build.title} className="rounded-3xl border border-border bg-white p-6 shadow-lg">
                                <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[hsl(var(--blue-tech))]">
                                    {build.industry}
                                </p>
                                <h3 className="text-xl font-display font-bold text-slate-900 mb-2">{build.title}</h3>
                                <p className="text-base text-muted-foreground leading-relaxed">{build.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="relative z-10 px-4 pb-28 pt-8 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-5xl">
                    <div className="overflow-hidden rounded-[2rem] border border-[hsl(var(--blue-tech))/12] bg-white shadow-[0_24px_80px_-36px_rgba(15,23,42,0.35)]">
                        <div className="grid gap-8 px-6 py-8 md:grid-cols-[1.35fr_0.9fr] md:px-10 md:py-10">
                            <div>
                                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-[hsl(var(--blue-tech))]">
                                    Work with Arnab
                                </p>
                                <h2 className="text-2xl font-display font-bold text-slate-900 md:text-3xl">
                                    Have an idea, or a process that slows your team down?
                                </h2>
                                <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
                                    You talk to the person building your product, know what you get at each milestone, and have support after launch.
                                </p>
                            </div>
                            <div className="flex flex-col items-stretch justify-center gap-3 md:items-end">
                                <Button
                                    asChild
                                    className="w-full rounded-full bg-[hsl(var(--blue-tech))] px-6 py-6 text-base text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[hsl(var(--blue-tech))/90] md:w-auto"
                                >
                                    <a href={arnabWhatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2">
                                        Talk to Arnab
                                        <ArrowRight className="h-4 w-4" />
                                    </a>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
