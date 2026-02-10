import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Box, GitBranch, CheckCircle2, Loader2, Clock, XCircle,
    Play, RotateCcw, Terminal, ChevronDown, ChevronUp
} from 'lucide-react';

const initialPipelines = [
    {
        id: 1, name: 'api-gateway', branch: 'main', commit: 'feat: add rate limiting', author: 'Sarah K.',
        stages: [
            { name: 'Build', status: 'completed', duration: '45s' },
            { name: 'Unit Tests', status: 'completed', duration: '1m 20s' },
            { name: 'Security Scan', status: 'completed', duration: '2m 10s' },
            { name: 'Staging', status: 'completed', duration: '3m 05s' },
            { name: 'Production', status: 'completed', duration: '1m 30s' },
        ],
        status: 'completed', time: '2 min ago',
    },
    {
        id: 2, name: 'order-service', branch: 'feature/v2-checkout', commit: 'refactor: optimize queries', author: 'Mike L.',
        stages: [
            { name: 'Build', status: 'completed', duration: '52s' },
            { name: 'Unit Tests', status: 'completed', duration: '2m 05s' },
            { name: 'Security Scan', status: 'completed', duration: '1m 45s' },
            { name: 'Staging', status: 'running', duration: '...' },
            { name: 'Production', status: 'pending', duration: '-' },
        ],
        status: 'running', time: '5 min ago',
    },
    {
        id: 3, name: 'payment-engine', branch: 'hotfix/timeout', commit: 'fix: increase timeout', author: 'Alex R.',
        stages: [
            { name: 'Build', status: 'completed', duration: '38s' },
            { name: 'Unit Tests', status: 'failed', duration: '1m 12s' },
            { name: 'Security Scan', status: 'pending', duration: '-' },
            { name: 'Staging', status: 'pending', duration: '-' },
            { name: 'Production', status: 'pending', duration: '-' },
        ],
        status: 'failed', time: '20 min ago',
    },
];

const logLines = [
    '$ docker build -t api-gateway:v2.4.2 .',
    '[1/8] FROM node:20-alpine@sha256:a1b2c3...',
    '[2/8] WORKDIR /app',
    '[3/8] COPY package*.json ./',
    '[4/8] RUN npm ci --production',
    '[5/8] COPY . .',
    '[6/8] RUN npm run build',
    '[7/8] RUN npm run test -- --ci',
    '✓ 142 tests passed, 0 failed',
    '[8/8] EXPOSE 8080',
    '=> exporting layers...',
    '=> writing image sha256:d4e5f6...',
    '$ trivy image api-gateway:v2.4.2',
    '✓ No vulnerabilities found (0 critical, 0 high)',
    '$ kubectl apply -f k8s/deployment.yaml',
    'deployment.apps/api-gateway configured',
    'service/api-gateway unchanged',
    '$ kubectl rollout status deployment/api-gateway -n production',
    'Waiting for deployment rollout to finish...',
    '3 of 3 updated replicas are available',
    '✓ Deployment successfully rolled out!',
];

function StageIcon({ status }) {
    if (status === 'completed') return <CheckCircle2 size={14} />;
    if (status === 'running') return <Loader2 size={14} className="spinning" />;
    if (status === 'failed') return <XCircle size={14} />;
    return <Clock size={14} />;
}

function TerminalLog({ pipelineId, onClose }) {
    const [visibleLines, setVisibleLines] = useState([]);
    const termRef = useRef(null);

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            if (i < logLines.length) {
                const currentLine = logLines[i];
                i++;
                setVisibleLines(prev => [...prev, currentLine]);
                if (termRef.current) termRef.current.scrollTop = termRef.current.scrollHeight;
            } else {
                clearInterval(interval);
            }
        }, 200);
        return () => clearInterval(interval);
    }, []);

    return (
        <motion.div
            className="terminal-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
        >
            <div className="terminal-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Terminal size={14} />
                    <span className="mono" style={{ fontSize: '0.8rem' }}>Build Logs</span>
                </div>
                <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-tertiary)', cursor: 'pointer' }}>
                    <ChevronUp size={16} />
                </button>
            </div>
            <div className="terminal-body" ref={termRef}>
                {visibleLines.map((line, i) => (
                    <motion.div
                        key={i}
                        className={`terminal-line ${line.startsWith('✓') ? 'success' : line.startsWith('$') ? 'command' : ''}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <span className="terminal-line-num">{i + 1}</span>
                        {line}
                    </motion.div>
                ))}
                {visibleLines.length < logLines.length && (
                    <div className="terminal-cursor">█</div>
                )}
            </div>
        </motion.div>
    );
}

export default function Pipelines() {
    const [pipelines, setPipelines] = useState(initialPipelines);
    const [openLog, setOpenLog] = useState(null);
    const [retrying, setRetrying] = useState(null);

    const handleRetry = (id) => {
        setRetrying(id);
        setPipelines(prev => prev.map(p => {
            if (p.id !== id) return p;
            return {
                ...p,
                status: 'running',
                stages: p.stages.map((s, i) => {
                    if (i === 0) return { ...s, status: 'running', duration: '...' };
                    return { ...s, status: 'pending', duration: '-' };
                }),
            };
        }));

        // Simulate stages completing one by one
        let stageIdx = 0;
        const interval = setInterval(() => {
            setPipelines(prev => prev.map(p => {
                if (p.id !== id) return p;
                const newStages = [...p.stages];
                if (stageIdx < newStages.length) {
                    newStages[stageIdx] = { ...newStages[stageIdx], status: 'completed', duration: `${Math.floor(Math.random() * 120 + 30)}s` };
                    if (stageIdx + 1 < newStages.length) {
                        newStages[stageIdx + 1] = { ...newStages[stageIdx + 1], status: 'running', duration: '...' };
                    }
                }
                const allDone = stageIdx >= newStages.length - 1;
                return { ...p, stages: newStages, status: allDone ? 'completed' : 'running' };
            }));
            stageIdx++;
            if (stageIdx >= 5) {
                clearInterval(interval);
                setRetrying(null);
            }
        }, 1500);
    };

    return (
        <div className="pipeline-list">
            {pipelines.map((pipe, i) => (
                <motion.div key={pipe.id} className="pipeline-item" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                    <div className="pipeline-header">
                        <div className="pipeline-name">
                            <Box size={16} color="#818cf8" />
                            <span className="mono">{pipe.name}</span>
                            <span className={`status-badge ${pipe.status === 'completed' ? 'healthy' : pipe.status === 'running' ? 'deploying' : 'error'}`}>
                                <span className={`status-dot ${pipe.status === 'running' ? 'pulse' : ''}`} />{pipe.status}
                            </span>
                        </div>
                        <div className="pipeline-actions">
                            {pipe.status === 'failed' && (
                                <button className="pipe-action-btn" onClick={() => handleRetry(pipe.id)} disabled={retrying === pipe.id}>
                                    <RotateCcw size={14} /> Retry
                                </button>
                            )}
                            <button className="pipe-action-btn" onClick={() => setOpenLog(openLog === pipe.id ? null : pipe.id)}>
                                <Terminal size={14} /> {openLog === pipe.id ? 'Hide' : 'Logs'}
                            </button>
                        </div>
                    </div>

                    <div className="pipeline-meta" style={{ marginBottom: 12 }}>
                        <span><GitBranch size={12} /> {pipe.branch}</span>
                        <span>{pipe.commit}</span>
                        <span>{pipe.time}</span>
                    </div>

                    <div className="pipeline-stages">
                        {pipe.stages.map((stage, j) => (
                            <span key={j} style={{ display: 'contents' }}>
                                <div className={`pipeline-stage ${stage.status}`}>
                                    <StageIcon status={stage.status} />
                                    {stage.name}
                                    <span style={{ fontSize: '0.7rem', opacity: 0.6 }}>{stage.duration}</span>
                                </div>
                                {j < pipe.stages.length - 1 && (
                                    <div className={`pipeline-connector ${stage.status === 'completed' ? 'completed' : ''}`} />
                                )}
                            </span>
                        ))}
                    </div>

                    <AnimatePresence>
                        {openLog === pipe.id && <TerminalLog pipelineId={pipe.id} onClose={() => setOpenLog(null)} />}
                    </AnimatePresence>
                </motion.div>
            ))}
        </div>
    );
}
