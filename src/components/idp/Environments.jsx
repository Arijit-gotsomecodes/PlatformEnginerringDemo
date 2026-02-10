import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Cloud, RefreshCw, ExternalLink, CheckCircle2, Loader2, Terminal, Trash2 } from 'lucide-react';

const initialEnvironments = [
    {
        id: 'dev', name: 'Development', status: 'healthy', region: 'eu-west-1',
        version: 'v2.4.1-dev', services: 12, uptime: '99.2%', lastDeploy: '2 min ago',
    },
    {
        id: 'staging', name: 'Staging', status: 'healthy', region: 'eu-west-1',
        version: 'v2.4.0', services: 12, uptime: '99.8%', lastDeploy: '1 hr ago',
    },
    {
        id: 'prod', name: 'Production', status: 'healthy', region: 'eu-west-1 + us-east-1',
        version: 'v2.3.8', services: 12, uptime: '99.99%', lastDeploy: '3 days ago',
    },
];

const provisionLogs = [
    '→ Initializing Terraform workspace...',
    '→ terraform plan -var-file=env.tfvars',
    '  + aws_eks_cluster.main will be created',
    '  + aws_rds_instance.primary will be created',
    '  + aws_elasticache_cluster.redis will be created',
    '  + aws_s3_bucket.artifacts will be created',
    '→ Plan: 4 to add, 0 to change, 0 to destroy',
    '→ terraform apply -auto-approve',
    '  Creating aws_eks_cluster.main...',
    '  Creating aws_rds_instance.primary...',
    '  Creating aws_elasticache_cluster.redis...',
    '  Creating aws_s3_bucket.artifacts...',
    '✓ Apply complete! Resources: 4 added',
    '→ Configuring kubectl context...',
    '→ Deploying base services via ArgoCD...',
    '✓ Environment ready!',
];

export default function Environments() {
    const [environments, setEnvironments] = useState(initialEnvironments);
    const [deploying, setDeploying] = useState(null);
    const [deployLogs, setDeployLogs] = useState([]);
    const [showNewEnv, setShowNewEnv] = useState(false);
    const [provisioning, setProvisioning] = useState(false);
    const [provProgress, setProvProgress] = useState([]);

    const handleDeploy = (envId) => {
        setDeploying(envId);
        setDeployLogs([]);
        const logs = [
            'Pulling latest images...',
            'Running pre-deploy checks...',
            'Applying Kubernetes manifests...',
            'Waiting for rollout...',
            '3 of 3 replicas ready',
            '✓ Deploy complete!',
        ];
        let i = 0;
        const interval = setInterval(() => {
            if (i < logs.length) {
                const currentLog = logs[i];
                i++;
                setDeployLogs(prev => [...prev, currentLog]);
            } else {
                clearInterval(interval);
                setTimeout(() => {
                    setDeploying(null);
                    setDeployLogs([]);
                    setEnvironments(prev => prev.map(e =>
                        e.id === envId ? { ...e, lastDeploy: 'Just now', version: 'v2.4.2' } : e
                    ));
                }, 1000);
            }
        }, 600);
    };

    const handleProvision = () => {
        setProvisioning(true);
        setProvProgress([]);
        let i = 0;
        const interval = setInterval(() => {
            if (i < provisionLogs.length) {
                const currentLog = provisionLogs[i];
                i++;
                setProvProgress(prev => [...prev, currentLog]);
            } else {
                clearInterval(interval);
                setTimeout(() => {
                    setProvisioning(false);
                    setShowNewEnv(false);
                    setProvProgress([]);
                    setEnvironments(prev => [...prev, {
                        id: 'qa-' + Date.now(), name: 'QA Environment', status: 'healthy',
                        region: 'eu-west-1', version: 'v2.4.1', services: 12,
                        uptime: '100%', lastDeploy: 'Just now',
                    }]);
                }, 1000);
            }
        }, 400);
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Managed Environments</h3>
                <button className="btn-primary" style={{ padding: '10px 20px', fontSize: '0.85rem' }}
                    onClick={() => setShowNewEnv(!showNewEnv)}>
                    <Cloud size={16} /> Provision New
                </button>
            </div>

            {showNewEnv && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="new-env-panel glass-card" style={{ padding: 24, marginBottom: 20 }}>
                    <h4 style={{ marginBottom: 16, fontSize: '0.95rem' }}>🚀 New Environment</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, marginBottom: 16 }}>
                        <div className="env-form-field">
                            <label>Name</label>
                            <input value="qa-environment" readOnly />
                        </div>
                        <div className="env-form-field">
                            <label>Region</label>
                            <select><option>eu-west-1</option><option>us-east-1</option></select>
                        </div>
                        <div className="env-form-field">
                            <label>Template</label>
                            <select><option>Standard Microservices</option><option>Data Pipeline</option></select>
                        </div>
                    </div>
                    {!provisioning ? (
                        <button className="btn-primary" style={{ padding: '10px 24px', fontSize: '0.85rem' }} onClick={handleProvision}>
                            <Terminal size={14} /> Start Provisioning
                        </button>
                    ) : (
                        <div className="provision-terminal">
                            <div className="terminal-header" style={{ padding: '8px 12px' }}>
                                <span className="mono" style={{ fontSize: '0.75rem' }}>Terraform Apply</span>
                                <Loader2 size={14} className="spinning" />
                            </div>
                            <div className="terminal-body" style={{ maxHeight: 200 }}>
                                {provProgress.map((line, i) => (
                                    <motion.div key={i} className={`terminal-line ${line.startsWith('✓') ? 'success' : line.startsWith('→') ? 'command' : ''}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                        {line}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    )}
                </motion.div>
            )}

            <div className="env-grid">
                {environments.map((env, i) => (
                    <motion.div key={env.id} className="env-card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                        <div className="env-card-header">
                            <div className="env-card-title"><Cloud size={18} color="#818cf8" />{env.name}</div>
                            <span className={`status-badge ${env.status}`}><span className="status-dot" />{env.status}</span>
                        </div>
                        <div className="env-details">
                            {[['Region', env.region], ['Version', env.version], ['Services', `${env.services} active`], ['Uptime', env.uptime], ['Last Deploy', env.lastDeploy]].map(([label, value]) => (
                                <div key={label} className="env-detail">
                                    <span className="env-detail-label">{label}</span>
                                    <span className="env-detail-value">{value}</span>
                                </div>
                            ))}
                        </div>

                        {deploying === env.id ? (
                            <div className="env-deploy-progress">
                                {deployLogs.map((log, j) => (
                                    <motion.div key={j} className={`deploy-log-line ${log.startsWith('✓') ? 'success' : ''}`} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
                                        {log.startsWith('✓') ? <CheckCircle2 size={12} /> : <Loader2 size={12} className="spinning" />} {log}
                                    </motion.div>
                                ))}
                            </div>
                        ) : (
                            <div className="env-actions">
                                <button className="env-btn primary" onClick={() => handleDeploy(env.id)}><RefreshCw size={14} /> Deploy</button>
                                <button className="env-btn"><ExternalLink size={14} /> View</button>
                            </div>
                        )}
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
