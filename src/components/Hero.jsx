import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Rocket, GitBranch, Shield } from 'lucide-react';

export default function Hero() {
    const scrollTo = (id) => {
        const el = document.querySelector(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="hero" id="hero">
            <div className="hero-bg-grid" />
            <div className="hero-glow hero-glow-1" />
            <div className="hero-glow hero-glow-2" />

            <div className="hero-content">
                <motion.div
                    className="hero-badge"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <Rocket size={16} />
                    Platform Engineering — The Future of DevOps
                </motion.div>

                <motion.h1
                    className="hero-title"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                >
                    Build Your{' '}
                    <span className="hero-title-gradient">Internal Developer Platform</span>
                </motion.h1>

                <motion.p
                    className="hero-description"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                >
                    Empower developers with self-service capabilities, automate infrastructure provisioning,
                    and accelerate software delivery with golden paths and standardized toolchains.
                </motion.p>

                <motion.div
                    className="hero-cta"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.7 }}
                >
                    <button className="btn-primary" onClick={() => scrollTo('#idp')}>
                        Explore the IDP
                        <ArrowRight size={18} />
                    </button>
                    <button className="btn-secondary" onClick={() => scrollTo('#what-is-pe')}>
                        Learn More
                        <ChevronDown size={18} />
                    </button>
                </motion.div>

                <motion.div
                    className="hero-stats"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.9 }}
                >
                    <div className="hero-stat">
                        <div className="hero-stat-value">
                            <Rocket size={20} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />
                            4x
                        </div>
                        <div className="hero-stat-label">Faster Deployments</div>
                    </div>
                    <div className="hero-stat">
                        <div className="hero-stat-value">
                            <GitBranch size={20} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />
                            60%
                        </div>
                        <div className="hero-stat-label">Less Toil</div>
                    </div>
                    <div className="hero-stat">
                        <div className="hero-stat-value">
                            <Shield size={20} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />
                            99.9%
                        </div>
                        <div className="hero-stat-label">Uptime SLA</div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
