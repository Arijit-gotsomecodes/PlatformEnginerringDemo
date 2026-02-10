import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
    XCircle, CheckCircle2, ArrowRight,
    Clock, TrendingUp, Users, Zap
} from 'lucide-react';

const beforeItems = [
    'Manual infrastructure provisioning',
    'Siloed teams, tickets for every request',
    'Inconsistent environments across teams',
    'Long lead times for new services',
    'Tribal knowledge, no documentation',
];

const afterItems = [
    'Self-service infrastructure in minutes',
    'Golden paths with guardrails',
    'Standardized, reproducible environments',
    'Deploy new services in < 30 mins',
    'Automated docs, service catalogs',
];

const stats = [
    { icon: Clock, value: '73%', label: 'Reduction in Lead Time' },
    { icon: TrendingUp, value: '4x', label: 'Deploy Frequency' },
    { icon: Users, value: '89%', label: 'Developer Satisfaction' },
    { icon: Zap, value: '< 15min', label: 'Time to New Service' },
];

function AnimatedSection({ children, className }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <motion.div
            ref={ref}
            className={className}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut' }}
        >
            {children}
        </motion.div>
    );
}

export default function WhatIsPE() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section className="what-is-pe" id="what-is-pe" ref={ref}>
            <div className="container">
                <AnimatedSection className="section-header">
                    <div className="section-label">Understanding the Shift</div>
                    <h2 className="section-title">
                        What is <span className="gradient-text">Platform Engineering</span>?
                    </h2>
                    <p className="section-subtitle">
                        Platform Engineering is the discipline of designing and building self-service
                        capabilities for software engineering organizations. It bridges the gap between
                        development and operations through Internal Developer Platforms.
                    </p>
                </AnimatedSection>

                <AnimatedSection>
                    <div className="pe-comparison">
                        <div className="pe-comparison-card glass-card">
                            <h3>
                                <XCircle size={20} color="#f87171" />
                                Without Platform Engineering
                            </h3>
                            <ul className="pe-comparison-list">
                                {beforeItems.map((item, i) => (
                                    <li key={i}>
                                        <XCircle size={16} color="#f87171" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="pe-comparison-arrow">
                            <ArrowRight size={24} />
                            <span>Transform</span>
                        </div>

                        <div className="pe-comparison-card glass-card">
                            <h3>
                                <CheckCircle2 size={20} color="#34d399" />
                                With Platform Engineering
                            </h3>
                            <ul className="pe-comparison-list">
                                {afterItems.map((item, i) => (
                                    <li key={i}>
                                        <CheckCircle2 size={16} color="#34d399" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </AnimatedSection>

                <motion.div
                    className="pe-stats-grid"
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, delay: 0.3 }}
                >
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            className="pe-stat-card glass-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                        >
                            <div className="pe-stat-icon">
                                <stat.icon size={22} />
                            </div>
                            <div className="pe-stat-value">{stat.value}</div>
                            <div className="pe-stat-label">{stat.label}</div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
