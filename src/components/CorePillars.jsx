import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
    GitBranch, Server, BarChart3,
    Fingerprint, Route, LayoutDashboard
} from 'lucide-react';

const pillars = [
    {
        icon: GitBranch,
        colorClass: 'cicd',
        title: 'CI/CD Automation',
        description: 'Automated build, test, and deployment pipelines that ensure fast, reliable software delivery with zero-touch releases.',
        tools: ['GitHub Actions', 'ArgoCD', 'Jenkins', 'Tekton'],
    },
    {
        icon: Server,
        colorClass: 'iac',
        title: 'Infrastructure as Code',
        description: 'Define, version, and manage infrastructure through declarative configuration files. Reproducible environments every time.',
        tools: ['Terraform', 'Pulumi', 'Crossplane', 'CloudFormation'],
    },
    {
        icon: BarChart3,
        colorClass: 'obs',
        title: 'Observability',
        description: 'Full-stack visibility into application performance with metrics, logs, and traces. Detect and resolve issues before users notice.',
        tools: ['Prometheus', 'Grafana', 'Datadog', 'OpenTelemetry'],
    },
    {
        icon: LayoutDashboard,
        colorClass: 'self-service',
        title: 'Developer Self-Service',
        description: 'Enable developers to provision resources, deploy services, and manage environments without waiting on platform teams.',
        tools: ['Backstage', 'Port', 'Humanitec', 'Kratix'],
    },
    {
        icon: Fingerprint,
        colorClass: 'security',
        title: 'Security & Compliance',
        description: 'Automated policy enforcement, secrets management, and compliance scanning baked into every stage of the delivery pipeline.',
        tools: ['Vault', 'OPA', 'Falco', 'Trivy'],
    },
    {
        icon: Route,
        colorClass: 'golden',
        title: 'Golden Paths',
        description: 'Opinionated, well-supported templates that guide developers toward best practices while maintaining flexibility.',
        tools: ['Cookiecutter', 'Yeoman', 'Backstage Templates'],
    },
];

export default function CorePillars() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section className="core-pillars" id="pillars" ref={ref}>
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <div className="section-label">Foundation</div>
                    <h2 className="section-title">
                        Core <span className="gradient-text">Pillars</span> of Platform Engineering
                    </h2>
                    <p className="section-subtitle">
                        A modern platform engineering practice is built on these six foundational
                        capabilities that work together to create a seamless developer experience.
                    </p>
                </motion.div>

                <div className="pillars-grid">
                    {pillars.map((pillar, i) => (
                        <motion.div
                            key={i}
                            className="pillar-card glass-card"
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                            whileHover={{ y: -4 }}
                        >
                            <div className={`pillar-icon ${pillar.colorClass}`}>
                                <pillar.icon size={24} />
                            </div>
                            <h3>{pillar.title}</h3>
                            <p>{pillar.description}</p>
                            <div className="pillar-tools">
                                {pillar.tools.map((tool, j) => (
                                    <span key={j} className="tech-badge">{tool}</span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
