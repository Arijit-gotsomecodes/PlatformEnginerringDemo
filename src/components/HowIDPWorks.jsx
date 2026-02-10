import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
    Code, Globe, Terminal, Send,
    Eye, Sparkles
} from 'lucide-react';

const steps = [
    {
        icon: Code,
        title: 'Developer Request',
        description: 'A developer needs a new microservice, database, or environment. Instead of filing a ticket, they use the self-service portal.',
        tags: ['Self-Service', 'No Tickets'],
    },
    {
        icon: Sparkles,
        title: 'Template Selection',
        description: 'The developer selects from golden path templates — pre-configured, opinionated project scaffolds with built-in best practices.',
        tags: ['Golden Paths', 'Backstage'],
    },
    {
        icon: Terminal,
        title: 'Automated Provisioning',
        description: 'Infrastructure as Code automatically provisions the required resources — Kubernetes namespaces, databases, CI/CD pipelines, monitoring.',
        tags: ['Terraform', 'Crossplane', 'ArgoCD'],
    },
    {
        icon: Send,
        title: 'Continuous Delivery',
        description: 'Code changes flow through automated pipelines — build, test, security scan, stage, and deploy — with zero manual intervention.',
        tags: ['CI/CD', 'GitOps', 'Automated Testing'],
    },
    {
        icon: Eye,
        title: 'Observability & Feedback',
        description: 'Full observability stack kicks in — metrics, logs, traces, and alerts. Teams get real-time feedback on service health and performance.',
        tags: ['Prometheus', 'Grafana', 'OpenTelemetry'],
    },
    {
        icon: Globe,
        title: 'Production Ready',
        description: 'The service is live in production with full compliance, security policies enforced, and SLOs defined. From request to production in under 30 minutes.',
        tags: ['SLOs', 'Compliance', 'Production'],
    },
];

export default function HowIDPWorks() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section className="how-idp" id="how-it-works" ref={ref}>
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <div className="section-label">Workflow</div>
                    <h2 className="section-title">
                        How the <span className="gradient-text">IDP</span> Works
                    </h2>
                    <p className="section-subtitle">
                        From developer request to production in minutes — here's how an
                        Internal Developer Platform streamlines the entire software delivery lifecycle.
                    </p>
                </motion.div>

                <div className="idp-flow">
                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            className="flow-step"
                            initial={{ opacity: 0, x: -30 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                        >
                            <div className="flow-step-number">
                                <step.icon size={22} />
                            </div>
                            <div className="flow-step-content">
                                <h3>{step.title}</h3>
                                <p>{step.description}</p>
                                <div className="flow-step-tags">
                                    {step.tags.map((tag, j) => (
                                        <span key={j} className="tech-badge">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
