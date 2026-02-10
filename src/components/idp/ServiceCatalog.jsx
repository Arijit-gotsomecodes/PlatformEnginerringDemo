import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search, Plus, Globe, Shield, ShoppingCart, MessageSquare,
    CreditCard, Database, X, GitBranch, Clock, Activity,
    ExternalLink, Terminal, BarChart3, AlertTriangle, CheckCircle2
} from 'lucide-react';

const services = [
    {
        name: 'api-gateway', desc: 'Central API gateway & routing', icon: Globe,
        status: 'healthy', tech: ['Go', 'gRPC', 'Envoy'], lastDeploy: '2 min ago',
        owner: 'Platform Team', repo: 'github.com/org/api-gateway',
        cpu: '12%', memory: '340MB', requests: '8.2k/s', errors: '0.01%',
        endpoints: ['/api/v1/*', '/api/v2/*', '/health', '/metrics'],
        recentDeploys: [
            { version: 'v2.4.1', time: '2 min ago', status: 'success' },
            { version: 'v2.4.0', time: '1 day ago', status: 'success' },
            { version: 'v2.3.9', time: '3 days ago', status: 'success' },
        ],
    },
    {
        name: 'auth-service', desc: 'Authentication & authorization', icon: Shield,
        status: 'healthy', tech: ['Node.js', 'JWT', 'Redis'], lastDeploy: '15 min ago',
        owner: 'Security Team', repo: 'github.com/org/auth-service',
        cpu: '8%', memory: '256MB', requests: '3.1k/s', errors: '0.00%',
        endpoints: ['/auth/login', '/auth/refresh', '/auth/verify', '/auth/logout'],
        recentDeploys: [
            { version: 'v1.8.3', time: '15 min ago', status: 'success' },
            { version: 'v1.8.2', time: '2 days ago', status: 'success' },
        ],
    },
    {
        name: 'order-service', desc: 'Order processing & management', icon: ShoppingCart,
        status: 'deploying', tech: ['Java', 'Spring', 'Kafka'], lastDeploy: 'Deploying...',
        owner: 'Commerce Team', repo: 'github.com/org/order-service',
        cpu: '34%', memory: '780MB', requests: '1.4k/s', errors: '0.02%',
        endpoints: ['/orders', '/orders/{id}', '/orders/status', '/checkout'],
        recentDeploys: [
            { version: 'v3.1.0', time: 'Now', status: 'deploying' },
            { version: 'v3.0.9', time: '6 hrs ago', status: 'success' },
        ],
    },
    {
        name: 'notification-svc', desc: 'Email, SMS & push notifications', icon: MessageSquare,
        status: 'healthy', tech: ['Python', 'Celery', 'RabbitMQ'], lastDeploy: '1 hr ago',
        owner: 'Platform Team', repo: 'github.com/org/notification-svc',
        cpu: '5%', memory: '180MB', requests: '420/s', errors: '0.00%',
        endpoints: ['/notify/email', '/notify/sms', '/notify/push', '/templates'],
        recentDeploys: [
            { version: 'v2.1.0', time: '1 hr ago', status: 'success' },
        ],
    },
    {
        name: 'payment-engine', desc: 'Payment processing & billing', icon: CreditCard,
        status: 'warning', tech: ['Rust', 'PostgreSQL', 'Stripe'], lastDeploy: '3 hrs ago',
        owner: 'Payments Team', repo: 'github.com/org/payment-engine',
        cpu: '22%', memory: '420MB', requests: '890/s', errors: '0.12%',
        endpoints: ['/payments', '/payments/refund', '/billing', '/invoices'],
        recentDeploys: [
            { version: 'v4.2.1', time: '3 hrs ago', status: 'success' },
            { version: 'v4.2.0', time: '1 day ago', status: 'failed' },
        ],
    },
    {
        name: 'data-pipeline', desc: 'ETL & real-time data processing', icon: Database,
        status: 'healthy', tech: ['Python', 'Spark', 'Airflow'], lastDeploy: '30 min ago',
        owner: 'Data Team', repo: 'github.com/org/data-pipeline',
        cpu: '45%', memory: '1.2GB', requests: '2.1k/s', errors: '0.00%',
        endpoints: ['/ingest', '/transform', '/jobs', '/schedules'],
        recentDeploys: [
            { version: 'v1.5.0', time: '30 min ago', status: 'success' },
        ],
    },
];

function ServiceDetail({ service, onClose }) {
    const Icon = service.icon;
    return (
        <motion.div
            className="service-detail-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
        >
            <motion.div
                className="service-detail-panel"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="sdp-header">
                    <div className="sdp-header-left">
                        <div className="service-icon"><Icon size={20} /></div>
                        <div>
                            <h3 className="mono">{service.name}</h3>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>{service.desc}</p>
                        </div>
                    </div>
                    <button className="sdp-close" onClick={onClose}><X size={20} /></button>
                </div>

                <div className="sdp-status-bar">
                    <span className={`status-badge ${service.status}`}>
                        <span className={`status-dot ${service.status === 'deploying' ? 'pulse' : ''}`} />
                        {service.status}
                    </span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>
                        Owner: {service.owner}
                    </span>
                </div>

                <div className="sdp-section">
                    <h4 className="sdp-section-title">Resource Usage</h4>
                    <div className="sdp-metrics-grid">
                        <div className="sdp-metric">
                            <Activity size={14} />
                            <span className="sdp-metric-label">CPU</span>
                            <span className="sdp-metric-value">{service.cpu}</span>
                        </div>
                        <div className="sdp-metric">
                            <BarChart3 size={14} />
                            <span className="sdp-metric-label">Memory</span>
                            <span className="sdp-metric-value">{service.memory}</span>
                        </div>
                        <div className="sdp-metric">
                            <ExternalLink size={14} />
                            <span className="sdp-metric-label">Requests</span>
                            <span className="sdp-metric-value">{service.requests}</span>
                        </div>
                        <div className="sdp-metric">
                            <AlertTriangle size={14} />
                            <span className="sdp-metric-label">Error Rate</span>
                            <span className="sdp-metric-value">{service.errors}</span>
                        </div>
                    </div>
                </div>

                <div className="sdp-section">
                    <h4 className="sdp-section-title">Tech Stack</h4>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        {service.tech.map((t, i) => <span key={i} className="tech-badge">{t}</span>)}
                    </div>
                </div>

                <div className="sdp-section">
                    <h4 className="sdp-section-title">Endpoints</h4>
                    <div className="sdp-endpoints">
                        {service.endpoints.map((ep, i) => (
                            <div key={i} className="sdp-endpoint mono">{ep}</div>
                        ))}
                    </div>
                </div>

                <div className="sdp-section">
                    <h4 className="sdp-section-title">Recent Deployments</h4>
                    <div className="sdp-deploys">
                        {service.recentDeploys.map((d, i) => (
                            <div key={i} className="sdp-deploy-item">
                                <CheckCircle2 size={14} color={d.status === 'success' ? '#34d399' : d.status === 'failed' ? '#f87171' : '#818cf8'} />
                                <span className="mono" style={{ fontSize: '0.85rem' }}>{d.version}</span>
                                <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{d.time}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="sdp-section">
                    <h4 className="sdp-section-title">Repository</h4>
                    <a href="#" className="sdp-repo-link" onClick={(e) => e.preventDefault()}>
                        <GitBranch size={14} />
                        <span className="mono">{service.repo}</span>
                        <ExternalLink size={12} />
                    </a>
                </div>

                <div className="sdp-actions">
                    <button className="btn-primary" style={{ padding: '10px 20px', fontSize: '0.85rem', flex: 1 }}>
                        <Terminal size={14} /> View Logs
                    </button>
                    <button className="btn-secondary" style={{ padding: '10px 20px', fontSize: '0.85rem', flex: 1 }}>
                        <ExternalLink size={14} /> Open
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function ServiceCatalog() {
    const [search, setSearch] = useState('');
    const [selectedService, setSelectedService] = useState(null);
    const [filterStatus, setFilterStatus] = useState('all');

    const filtered = services.filter((svc) => {
        const matchesSearch = svc.name.toLowerCase().includes(search.toLowerCase()) ||
            svc.desc.toLowerCase().includes(search.toLowerCase()) ||
            svc.tech.some(t => t.toLowerCase().includes(search.toLowerCase()));
        const matchesFilter = filterStatus === 'all' || svc.status === filterStatus;
        return matchesSearch && matchesFilter;
    });

    return (
        <div>
            <div className="service-catalog-header">
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button className="btn-primary" style={{ padding: '10px 20px', fontSize: '0.85rem' }}>
                        <Plus size={16} /> New Service
                    </button>
                    <div className="sc-filters">
                        {['all', 'healthy', 'warning', 'deploying'].map((f) => (
                            <button
                                key={f}
                                className={`sc-filter-btn ${filterStatus === f ? 'active' : ''}`}
                                onClick={() => setFilterStatus(f)}
                            >
                                {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
                                {f !== 'all' && (
                                    <span className="sc-filter-count">
                                        {services.filter(s => s.status === f).length}
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="service-search">
                    <Search size={16} />
                    <input
                        placeholder="Search services, tech..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    {search && (
                        <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', color: 'var(--text-tertiary)', cursor: 'pointer' }}>
                            <X size={14} />
                        </button>
                    )}
                </div>
            </div>

            <div className="service-list">
                <AnimatePresence>
                    {filtered.map((svc, i) => (
                        <motion.div
                            key={svc.name}
                            className="service-item clickable"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ delay: i * 0.04 }}
                            onClick={() => setSelectedService(svc)}
                            layout
                        >
                            <div className="service-info">
                                <div className="service-icon"><svc.icon size={20} /></div>
                                <div>
                                    <div className="service-name mono">{svc.name}</div>
                                    <div className="service-desc">{svc.desc}</div>
                                </div>
                            </div>
                            <div className="service-tech">
                                {svc.tech.map((t, j) => <span key={j} className="tech-badge">{t}</span>)}
                            </div>
                            <span className={`status-badge ${svc.status}`}>
                                <span className={`status-dot ${svc.status === 'deploying' ? 'pulse' : ''}`} />
                                {svc.status}
                            </span>
                            <span className="service-time">{svc.lastDeploy}</span>
                        </motion.div>
                    ))}
                </AnimatePresence>
                {filtered.length === 0 && (
                    <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-tertiary)' }}>
                        No services found matching "{search}"
                    </div>
                )}
            </div>

            <AnimatePresence>
                {selectedService && (
                    <ServiceDetail service={selectedService} onClose={() => setSelectedService(null)} />
                )}
            </AnimatePresence>
        </div>
    );
}
