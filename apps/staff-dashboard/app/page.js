'use client';
import { useEffect, useState } from 'react';
import styles from './page.module.css';

export default function Dashboard() {
  const [densities, setDensities] = useState([]);
  
  useEffect(() => {
    // In a real MVP this connects to socket.io or gateway
    // Here we simulate the real-time AI mock interval
    const fetchMockData = () => {
      const zones = ["Gate A", "Gate B", "Concourse 1", "Food Court", "Bathroom East"];
      const newDensities = zones.map(zone => {
        const den = Math.random();
        return {
          id: zone,
          name: zone,
          density: (den * 100).toFixed(1),
          status: den > 0.85 ? 'critical' : den > 0.6 ? 'warning' : 'normal',
          wait_time: Math.max(1, Math.floor(den * 15 + Math.random() * 5))
        }
      });
      setDensities(newDensities.sort((a,b) => b.density - a.density));
    };

    fetchMockData();
    const interval = setInterval(fetchMockData, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <div className={styles.logo}>StadiumPulse</div>
        <div className={styles.liveBadge}>
          <span className="status-indicator normal anim-pulse"></span>
          LIVE MONITORING
        </div>
      </header>

      <div className={styles.grid}>
        {/* Heatmap Area */}
        <div className={`${styles.card} glass-panel ${styles.mainHeatmap}`}>
          <h2 className={styles.cardTitle}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '8px'}}><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
            Venue AI Heatmap
          </h2>
          <div className={styles.stadiumGraphic}>
             <div className={styles.mockPitch}>
                 <div className={`${styles.hotspot} ${styles.hotspot1} anim-pulse`}></div>
                 <div className={`${styles.hotspot} ${styles.hotspot2} anim-pulse`}></div>
             </div>
          </div>
        </div>

        {/* Dynamic Zone Queue List */}
        <div className={styles.sidePanel}>
          <div className={`${styles.card} glass-panel`}>
            <h2 className={styles.cardTitle}>
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '8px'}}><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
               AI Queue Predictions
            </h2>
            <div className={styles.zoneList}>
              {densities.slice(0, 3).map((zone) => (
                <div key={zone.id} className={styles.zoneItem}>
                  <div>
                    <span className={`status-indicator ${zone.status}`}></span>
                    <span className={styles.zoneName}>{zone.name}</span>
                  </div>
                  <div className={styles.zoneData}>
                    <div className={styles.zoneMetric}>{zone.wait_time} min</div>
                    <div style={{fontSize: '0.8rem', color: 'var(--text-secondary)'}}>Est. Wait</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={`${styles.card} glass-panel`}>
            <h2 className={styles.cardTitle}>Live Crowd Alerts</h2>
            <div className={styles.zoneList}>
               {densities.filter(z => z.status === 'critical').map(zone => (
                   <div key={`alert-${zone.id}`} className={styles.zoneItem} style={{borderColor: 'rgba(255, 77, 79, 0.3)'}}>
                     <div>🚨 <span className={styles.zoneName}>{zone.name}</span> congested</div>
                     <div className={styles.zoneData}>
                        <div className={styles.zoneMetric} style={{color: 'var(--critical-color)'}}>{zone.density}%</div>
                     </div>
                   </div>
               ))}
               {densities.filter(z => z.status === 'critical').length === 0 && (
                   <div style={{color: 'var(--text-secondary)', textAlign: 'center'}}>No critical anomalies detected.</div>
               )}
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
