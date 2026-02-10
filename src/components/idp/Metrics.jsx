import { useState } from 'react';
import { motion } from 'framer-motion';

const timeRanges = ['1h', '6h', '24h', '7d', '30d'];

const metricsData = {
    '1h': [
        { title: 'Request Rate', value: '12.4k', unit: 'req/s', change: '+12%', changeType: 'positive', bars: [45, 52, 48, 60, 55, 70, 65, 72, 68, 80, 75, 82, 78, 85, 80, 88], barColor: 'primary', peak: '15.2k' },
        { title: 'Error Rate', value: '0.03%', unit: '', change: '-8%', changeType: 'positive', bars: [20, 15, 18, 12, 25, 10, 8, 15, 12, 10, 8, 6, 10, 8, 5, 3], barColor: 'danger', peak: '0.12%' },
        { title: 'P95 Latency', value: '142', unit: 'ms', change: '-15%', changeType: 'positive', bars: [60, 55, 62, 50, 45, 52, 48, 40, 42, 38, 35, 40, 38, 32, 30, 28], barColor: 'warning', peak: '280ms' },
        { title: 'Availability', value: '99.99%', unit: '', change: '+0.01%', changeType: 'positive', bars: [95, 96, 97, 95, 98, 97, 99, 98, 99, 98, 99, 99, 100, 99, 100, 100], barColor: 'success', peak: '100%' },
    ],
    '24h': [
        { title: 'Request Rate', value: '10.8k', unit: 'req/s', change: '+5%', changeType: 'positive', bars: [30, 35, 40, 55, 60, 70, 75, 80, 85, 80, 70, 60, 45, 50, 55, 65], barColor: 'primary', peak: '14.1k' },
        { title: 'Error Rate', value: '0.05%', unit: '', change: '-3%', changeType: 'positive', bars: [25, 20, 15, 10, 15, 20, 12, 8, 10, 15, 8, 5, 10, 8, 6, 4], barColor: 'danger', peak: '0.18%' },
        { title: 'P95 Latency', value: '168', unit: 'ms', change: '-8%', changeType: 'positive', bars: [70, 65, 72, 60, 55, 62, 58, 50, 52, 48, 45, 50, 48, 42, 40, 38], barColor: 'warning', peak: '320ms' },
        { title: 'Availability', value: '99.97%', unit: '', change: '-0.02%', changeType: 'negative', bars: [99, 98, 99, 97, 98, 99, 100, 99, 98, 99, 100, 99, 100, 99, 100, 100], barColor: 'success', peak: '100%' },
    ],
};

export default function Metrics() {
    const [range, setRange] = useState('1h');
    const data = metricsData[range] || metricsData['1h'];

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>System Metrics</h3>
                <div className="time-range-selector">
                    {timeRanges.map(t => (
                        <button key={t} className={`time-range-btn ${range === t ? 'active' : ''}`} onClick={() => setRange(t)}>
                            {t}
                        </button>
                    ))}
                </div>
            </div>

            <div className="metrics-grid">
                {data.map((metric, i) => (
                    <motion.div key={metric.title} className="metric-card" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.08 }}>
                        <div className="metric-card-header">
                            <span className="metric-card-title">{metric.title}</span>
                            <span className={`metric-change ${metric.changeType}`}>{metric.change}</span>
                        </div>
                        <div className="metric-value">
                            {metric.value}
                            {metric.unit && <span style={{ fontSize: '0.9rem', color: 'var(--text-tertiary)', marginLeft: 4 }}>{metric.unit}</span>}
                        </div>
                        <div className="metric-chart">
                            {metric.bars.map((height, j) => (
                                <motion.div key={`${range}-${j}`} className={`metric-bar ${metric.barColor}`}
                                    initial={{ height: 0 }} animate={{ height: `${height}%` }}
                                    transition={{ delay: 0.1 + j * 0.03, duration: 0.5 }} />
                            ))}
                        </div>
                        <div className="metric-footer">
                            <span>Last {range}</span>
                            <span>Peak: {metric.peak}</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
