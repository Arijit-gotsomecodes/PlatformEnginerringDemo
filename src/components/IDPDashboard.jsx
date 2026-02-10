import { useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef } from 'react';
import { BookOpen, GitBranch, Cloud, BarChart3, Server } from 'lucide-react';

import ServiceCatalog from './idp/ServiceCatalog';
import Pipelines from './idp/Pipelines';
import Environments from './idp/Environments';
import Metrics from './idp/Metrics';
import Infrastructure from './idp/Infrastructure';

const tabs = [
    { id: 'catalog', label: 'Service Catalog', icon: BookOpen, count: 6 },
    { id: 'pipelines', label: 'Deployments', icon: GitBranch, count: 3 },
    { id: 'envs', label: 'Environments', icon: Cloud, count: 3 },
    { id: 'metrics', label: 'Metrics', icon: BarChart3 },
    { id: 'infra', label: 'Infrastructure', icon: Server, count: 2 },
];

export default function IDPDashboard() {
    const [activeTab, setActiveTab] = useState('catalog');
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });

    const renderContent = () => {
        switch (activeTab) {
            case 'catalog': return <ServiceCatalog />;
            case 'pipelines': return <Pipelines />;
            case 'envs': return <Environments />;
            case 'metrics': return <Metrics />;
            case 'infra': return <Infrastructure />;
            default: return <ServiceCatalog />;
        }
    };

    return (
        <section className="idp-section" id="idp" ref={ref}>
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <div className="section-label">Interactive Demo</div>
                    <h2 className="section-title">
                        Internal Developer <span className="gradient-text">Platform</span>
                    </h2>
                    <p className="section-subtitle">
                        Explore the fully interactive IDP dashboard — search services, trigger deployments,
                        provision environments, monitor metrics, and scale infrastructure in real-time.
                    </p>
                </motion.div>

                <motion.div
                    className="idp-dashboard"
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, delay: 0.2 }}
                >
                    <div className="idp-topbar">
                        <div className="idp-topbar-left">
                            <div className="idp-topbar-dots">
                                <div className="idp-topbar-dot red" />
                                <div className="idp-topbar-dot yellow" />
                                <div className="idp-topbar-dot green" />
                            </div>
                            <span className="idp-topbar-title">platform-ops.internal</span>
                        </div>
                        <div className="idp-topbar-right">
                            <div className="idp-topbar-indicator">
                                <div className="dot" />
                                All systems operational
                            </div>
                        </div>
                    </div>

                    <div className="idp-tabs">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                className={`idp-tab ${activeTab === tab.id ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab.id)}
                            >
                                <tab.icon size={16} />
                                {tab.label}
                                {tab.count !== undefined && (
                                    <span className="idp-tab-count">{tab.count}</span>
                                )}
                            </button>
                        ))}
                    </div>

                    <div className="idp-content">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.25 }}
                            >
                                {renderContent()}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
