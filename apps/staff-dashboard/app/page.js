'use client';
import { useEffect, useState, useCallback } from 'react';
import styles from './page.module.css';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api-gateway-565625473064.us-central1.run.app';

async function gqlFetch(query) {
  const res = await fetch(`${API_URL}/graphql`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query }),
  });
  const json = await res.json();
  return json.data;
}

export default function Dashboard() {
  const [densities, setDensities] = useState([]);
  const [incentives, setIncentives] = useState([]);
  const [lastUpdated, setLastUpdated] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('heatmap');

  const fetchData = useCallback(async () => {
    try {
      const data = await gqlFetch(`
        query {
          crowdDensity { zone_id density_level status }
          getDynamicIncentives { stand_id current_density flash_discount_percent message }
        }
      `);
      if (data) {
        if (data.crowdDensity) setDensities(data.crowdDensity.sort((a, b) => b.density_level - a.density_level));
        if (data.getDynamicIncentives) setIncentives(data.getDynamicIncentives);
        setLastUpdated(new Date().toLocaleTimeString());
      }
    } catch (err) {
      console.error('API fetch failed:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, [fetchData]);

  const getStatusColor = (status) => {
    if (status === 'CRITICAL') return 'var(--critical-color)';
    if (status === 'WARNING') return 'var(--warning-color)';
    return 'var(--normal-color)';
  };

  const criticalZones = densities.filter(z => z.status === 'CRITICAL');

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <div className={styles.logoBlock}>
          <div className={styles.logo}>🏟️ StadiumPulse</div>
          <div className={styles.subtitle}>AI-Powered Venue Command Center</div>
        </div>
        <div className={styles.headerRight}>
          <div className={styles.statChip}>
            <span className={`status-indicator ${criticalZones.length > 0 ? 'critical anim-pulse' : 'normal'}`}></span>
            {criticalZones.length > 0 ? `${criticalZones.length} CRITICAL ZONE${criticalZones.length > 1 ? 'S' : ''}` : 'ALL CLEAR'}
          </div>
          <div className={styles.liveBadge}>
            <span className="status-indicator normal anim-pulse"></span>
            LIVE · {lastUpdated || 'Connecting...'}
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className={styles.tabs}>
        <button className={`${styles.tab} ${activeTab === 'heatmap' ? styles.activeTab : ''}`} onClick={() => setActiveTab('heatmap')}>📊 Crowd Heatmap</button>
        <button className={`${styles.tab} ${activeTab === 'incentives' ? styles.activeTab : ''}`} onClick={() => setActiveTab('incentives')}>💸 Dynamic Incentives</button>
      </div>

      {loading ? (
        <div className={styles.loader}>
          <div className={styles.spinner}></div>
          <p>Connecting to AI Engine...</p>
        </div>
      ) : activeTab === 'heatmap' ? (
        <div className={styles.grid}>
          {/* Heatmap */}
          <div className={`${styles.card} glass-panel ${styles.mainHeatmap}`}>
            <h2 className={styles.cardTitle}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight: '8px'}}><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
              Venue AI Heatmap — Live Density
            </h2>
            <div className={styles.stadiumGraphic}>
              <div className={styles.venueLayout}>
                {densities.map((zone) => (
                  <div
                    key={zone.zone_id}
                    className={styles.zoneBlock}
                    style={{ '--density': zone.density_level, '--color': getStatusColor(zone.status) }}
                    title={`${zone.zone_id}: ${(zone.density_level * 100).toFixed(0)}% density`}
                  >
                    <div className={styles.zoneHeat} style={{
                      background: `radial-gradient(circle, ${getStatusColor(zone.status)}88 0%, transparent 70%)`,
                      opacity: 0.4 + zone.density_level * 0.6
                    }}></div>
                    <div className={styles.zoneLabel}>{zone.zone_id.replace(/_/g, ' ').toUpperCase()}</div>
                    <div className={styles.zonePercent} style={{ color: getStatusColor(zone.status) }}>
                      {(zone.density_level * 100).toFixed(0)}%
                    </div>
                    <div className={styles.zoneStatus} style={{ color: getStatusColor(zone.status) }}>{zone.status}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Side panels */}
          <div className={styles.sidePanel}>
            <div className={`${styles.card} glass-panel`}>
              <h2 className={styles.cardTitle}>⏳ AI Queue Predictions</h2>
              <div className={styles.zoneList}>
                {densities.slice(0, 4).map((zone) => (
                  <div key={zone.zone_id} className={styles.zoneItem}>
                    <div>
                      <span className={`status-indicator ${zone.status.toLowerCase()}`}></span>
                      <span className={styles.zoneName}>{zone.zone_id.replace(/_/g, ' ')}</span>
                    </div>
                    <div className={styles.zoneData}>
                      <div className={styles.zoneMetric} style={{ color: getStatusColor(zone.status) }}>
                        {Math.max(1, Math.floor(zone.density_level * 18))} min
                      </div>
                      <div style={{fontSize: '0.75rem', color: 'var(--text-secondary)'}}>Est. Wait</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={`${styles.card} glass-panel`}>
              <h2 className={styles.cardTitle}>🚨 Live Crowd Alerts</h2>
              <div className={styles.zoneList}>
                {criticalZones.length > 0 ? criticalZones.map(zone => (
                  <div key={`alert-${zone.zone_id}`} className={styles.alertItem}>
                    <div>🚨 <span className={styles.zoneName}>{zone.zone_id.replace(/_/g, ' ')}</span></div>
                    <div className={styles.zoneData}>
                      <div className={styles.zoneMetric} style={{color: 'var(--critical-color)'}}>
                        {(zone.density_level * 100).toFixed(0)}%
                      </div>
                    </div>
                  </div>
                )) : (
                  <div style={{color: 'var(--normal-color)', textAlign: 'center', padding: '1rem'}}>
                    ✅ No critical anomalies detected
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Incentives Tab */
        <div className={styles.incentivesGrid}>
          <div className={styles.incentivesHeader}>
            <h2>💡 Behavioral Economics Engine</h2>
            <p>AI-generated flash discounts redirecting crowd away from congested zones in real-time</p>
          </div>
          {incentives.length > 0 ? incentives.map((inc) => (
            <div key={inc.stand_id} className={`${styles.incentiveCard} glass-panel`}>
              <div className={styles.discountBadge}>-{inc.flash_discount_percent}%</div>
              <h3 className={styles.standName}>{inc.stand_id}</h3>
              <p className={styles.incentiveMsg}>{inc.message}</p>
              <div className={styles.densityBar}>
                <div className={styles.densityFill} style={{ width: `${inc.current_density * 100}%` }}></div>
              </div>
              <div className={styles.densityLabel}>Current Density: {(inc.current_density * 100).toFixed(0)}%</div>
            </div>
          )) : (
            <div className={`${styles.noIncentives} glass-panel`}>
              🏟️ All zones at optimal capacity. No discounts needed right now!
            </div>
          )}
        </div>
      )}
    </main>
  );
}
