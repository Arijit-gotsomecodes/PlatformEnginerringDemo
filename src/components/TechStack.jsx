import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const tools = [
    { name: 'Kubernetes', icon: '☸️' },
    { name: 'Terraform', icon: '🏗️' },
    { name: 'ArgoCD', icon: '🔄' },
    { name: 'Backstage', icon: '🎭' },
    { name: 'Prometheus', icon: '🔥' },
    { name: 'Grafana', icon: '📊' },
    { name: 'Docker', icon: '🐳' },
    { name: 'Helm', icon: '⎈' },
    { name: 'Vault', icon: '🔐' },
    { name: 'GitLab CI', icon: '🦊' },
    { name: 'GitHub Actions', icon: '⚡' },
    { name: 'Istio', icon: '🕸️' },
    { name: 'Crossplane', icon: '☁️' },
    { name: 'Pulumi', icon: '🫀' },
    { name: 'OpenTelemetry', icon: '📡' },
    { name: 'Tekton', icon: '🔧' },
    { name: 'Kustomize', icon: '📦' },
    { name: 'FluxCD', icon: '🔀' },
    { name: 'Trivy', icon: '🛡️' },
    { name: 'Falco', icon: '🦅' },
];

export default function TechStack() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-50px' });

    // Duplicate the tools list for seamless marquee
    const doubledTools = [...tools, ...tools];

    return (
        <section className="tech-marquee-section" id="tech-stack" ref={ref}>
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <div className="section-label">Ecosystem</div>
                    <h2 className="section-title">
                        Platform Engineering <span className="gradient-text">Tech Stack</span>
                    </h2>
                </motion.div>
            </div>

            <motion.div
                className="marquee-wrapper"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <div className="marquee-track">
                    {doubledTools.map((tool, i) => (
                        <div key={i} className="marquee-item">
                            <span className="marquee-item-icon">{tool.icon}</span>
                            <span className="marquee-item-name">{tool.name}</span>
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
