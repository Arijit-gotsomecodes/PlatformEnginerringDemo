import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Server, Cpu, HardDrive, Activity, ChevronDown, ChevronUp, Plus, Minus, Box } from 'lucide-react';

const initialClusters = [
    {
        id: 'eu', name: 'prod-eu-west', provider: 'AWS EKS', status: 'healthy',
        nodes: 12, pods: 156, totalPods: 200,
        cpu: { used: 67, label: '67%' }, memory: { used: 54, label: '54%' },
        storage: { used: 42, label: '42%' }, version: 'v1.28.3',
        namespaces: [
            { name: 'default', pods: 8, status: 'healthy' },
            { name: 'api-services', pods: 42, status: 'healthy' },
            { name: 'data-pipeline', pods: 28, status: 'healthy' },
            { name: 'monitoring', pods: 16, status: 'healthy' },
            { name: 'payments', pods: 34, status: 'warning' },
            { name: 'ingress', pods: 12, status: 'healthy' },
        ],
    },
    {
        id: 'us', name: 'prod-us-east', provider: 'AWS EKS', status: 'healthy',
        nodes: 8, pods: 98, totalPods: 150,
        cpu: { used: 45, label: '45%' }, memory: { used: 62, label: '62%' },
        storage: { used: 38, label: '38%' }, version: 'v1.28.3',
        namespaces: [
            { name: 'default', pods: 4, status: 'healthy' },
            { name: 'api-services', pods: 32, status: 'healthy' },
            { name: 'data-pipeline', pods: 18, status: 'healthy' },
            { name: 'monitoring', pods: 12, status: 'healthy' },
            { name: 'payments', pods: 20, status: 'healthy' },
        ],
    },
];

export default function Infrastructure() {
    const [clusters, setClusters] = useState(initialClusters);
    const [expanded, setExpanded] = useState(null);
    const [scaling, setScaling] = useState(null);

    const getProgressClass = (val) => val > 80 ? 'high' : val > 60 ? 'moderate' : 'normal';

    const handleScale = (clusterId, delta) => {
        setScaling(clusterId);
        setTimeout(() => {
            setClusters(prev => prev.map(c => {
                if (c.id !== clusterId) return c;
                const newNodes = Math.max(1, c.nodes + delta);
                const cpuUsed = Math.max(10, Math.min(95, c.cpu.used - delta * 5));
                return {
                    ...c, nodes: newNodes,
                    cpu: { used: cpuUsed, label: `${cpuUsed}%` },
                };
            }));
            setScaling(null);
        }, 800);
    };

    return (
        <div className="infra-grid">
            {clusters.map((cluster, i) => (
                <motion.div key={cluster.id} className="infra-cluster" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                    <div className="infra-cluster-header">
                        <div className="infra-cluster-name">
                            <Server size={18} color="#818cf8" />
                            <span className="mono">{cluster.name}</span>
                        </div>
                        <span className={`status-badge ${cluster.status}`}><span className="status-dot" />{cluster.provider}</span>
                    </div>

                    <div className="infra-stats">
                        <div className="infra-stat">
                            <div className="infra-stat-value">{cluster.nodes}</div>
                            <div className="infra-stat-label">Nodes</div>
                        </div>
                        <div className="infra-stat">
                            <div className="infra-stat-value">{cluster.pods}</div>
                            <div className="infra-stat-label">Pods</div>
                        </div>
                        <div className="infra-stat">
                            <div className="infra-stat-value">{cluster.version}</div>
                            <div className="infra-stat-label">K8s</div>
                        </div>
                    </div>

                    <div className="infra-scale-controls">
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>Scale Nodes:</span>
                        <div style={{ display: 'flex', gap: 6 }}>
                            <button className="scale-btn" onClick={() => handleScale(cluster.id, -1)} disabled={scaling === cluster.id}>
                                <Minus size={14} />
                            </button>
                            <span className="mono" style={{ minWidth: 24, textAlign: 'center', lineHeight: '28px' }}>
                                {scaling === cluster.id ? '...' : cluster.nodes}
                            </span>
                            <button className="scale-btn" onClick={() => handleScale(cluster.id, 1)} disabled={scaling === cluster.id}>
                                <Plus size={14} />
                            </button>
                        </div>
                    </div>

                    <div className="infra-resources">
                        {[
                            { icon: Cpu, label: 'CPU', data: cluster.cpu },
                            { icon: HardDrive, label: 'Memory', data: cluster.memory },
                            { icon: Activity, label: 'Storage', data: cluster.storage },
                        ].map(({ icon: Icon, label, data }) => (
                            <div key={label} className="infra-resource">
                                <span className="infra-resource-label"><Icon size={14} /> {label}</span>
                                <div className="infra-progress">
                                    <motion.div className={`infra-progress-bar ${getProgressClass(data.used)}`}
                                        initial={{ width: 0 }} animate={{ width: `${data.used}%` }}
                                        transition={{ delay: 0.5, duration: 1 }} />
                                </div>
                                <span className="infra-resource-value">{data.label}</span>
                            </div>
                        ))}
                    </div>

                    <button className="ns-toggle-btn" onClick={() => setExpanded(expanded === cluster.id ? null : cluster.id)}>
                        <Box size={14} />
                        <span>Namespaces ({cluster.namespaces.length})</span>
                        {expanded === cluster.id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>

                    <AnimatePresence>
                        {expanded === cluster.id && (
                            <motion.div className="ns-list" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                                {cluster.namespaces.map((ns, j) => (
                                    <div key={j} className="ns-item">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                            <span className={`status-dot ${ns.status === 'healthy' ? '' : 'pulse'}`} style={{ color: ns.status === 'healthy' ? '#34d399' : '#fbbf24', background: ns.status === 'healthy' ? '#34d399' : '#fbbf24', width: 6, height: 6, borderRadius: '50%', display: 'inline-block' }} />
                                            <span className="mono" style={{ fontSize: '0.85rem' }}>{ns.name}</span>
                                        </div>
                                        <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{ns.pods} pods</span>
                                    </div>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            ))}
        </div>
    );
}
