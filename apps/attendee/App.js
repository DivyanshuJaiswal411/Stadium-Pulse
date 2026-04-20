import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, SafeAreaView, ActivityIndicator } from 'react-native';

// Simulated SOTA AI Connection
export default function App() {
  const [activeTab, setActiveTab] = useState('Map');
  const [route, setRoute] = useState(null);
  const [loading, setLoading] = useState(false);

  const requestRoute = () => {
    setLoading(true);
    // Simulate AI routing avoiding congestion
    setTimeout(() => {
      setRoute({
        path: ["Gate A", "Concourse 1", "Bathroom East", "Seat Block 12"],
        time: "8 mins",
        reason: "Avoided Gate B due to heavy congestion."
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>StadiumPulse Attendee</Text>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity onPress={() => setActiveTab('Map')} style={[styles.tab, activeTab === 'Map' && styles.activeTab]}>
          <Text style={styles.tabText}>AI Map & Routing</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setActiveTab('Food')} style={[styles.tab, activeTab === 'Food' && styles.activeTab]}>
          <Text style={styles.tabText}>Live Queues</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {activeTab === 'Map' ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Find Optimal Route</Text>
            <Text style={styles.textBody}>Navigate the stadium avoiding crowds.</Text>

            <TouchableOpacity style={styles.primaryButton} onPress={requestRoute}>
              <Text style={styles.btnText}>Generate Route Plan</Text>
            </TouchableOpacity>

            {loading && <ActivityIndicator style={{marginTop: 20}} color="#00f2fe" />}
            
            {route && !loading && (
              <View style={styles.routeBox}>
                <Text style={styles.routeTitle}>Optimal Path ({route.time})</Text>
                {route.path.map((step, idx) => (
                  <Text key={idx} style={styles.routeStep}>{idx + 1}. {step}</Text>
                ))}
                <Text style={styles.routeReason}>💡 {route.reason}</Text>
              </View>
            )}
            
            <View style={styles.mockMapArea}>
              <Text style={styles.mockMapText}>Interactive Map Area</Text>
            </View>
          </View>
        ) : (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Live Food & Bathrooms</Text>
            <View style={styles.queueItem}>
              <Text style={styles.queueName}>Food Court Main</Text>
              <Text style={styles.queueTime}>12 min wait</Text>
            </View>
            <View style={styles.queueItem}>
              <Text style={styles.queueName}>Bathroom East</Text>
              <Text style={[styles.queueTime, {color: '#52c41a'}]}>2 min wait</Text>
            </View>
            <View style={styles.queueItem}>
              <Text style={styles.queueName}>Merch Store 1</Text>
              <Text style={[styles.queueTime, {color: '#faad14'}]}>8 min wait</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0b0f19' },
  header: { padding: 20, paddingTop: 60, borderBottomWidth: 1, borderBottomColor: '#1e293b' },
  headerText: { fontSize: 24, fontWeight: 'bold', color: '#00f2fe' },
  tabs: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#1e293b' },
  tab: { flex: 1, padding: 15, alignItems: 'center' },
  activeTab: { borderBottomWidth: 2, borderBottomColor: '#00f2fe' },
  tabText: { color: '#ffffff', fontWeight: '600' },
  content: { padding: 20 },
  card: { backgroundColor: '#141b2d', padding: 20, borderRadius: 12, marginBottom: 20 },
  cardTitle: { fontSize: 18, color: '#ffffff', fontWeight: 'bold', marginBottom: 10 },
  textBody: { color: '#94a3b8', marginBottom: 20 },
  primaryButton: { backgroundColor: '#00f2fe', padding: 15, borderRadius: 8, alignItems: 'center' },
  btnText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
  routeBox: { marginTop: 20, padding: 15, backgroundColor: 'rgba(0, 242, 254, 0.1)', borderRadius: 8 },
  routeTitle: { color: '#00f2fe', fontWeight: 'bold', marginBottom: 10 },
  routeStep: { color: '#fff', marginBottom: 5 },
  routeReason: { color: '#faad14', marginTop: 10, fontStyle: 'italic', fontSize: 12 },
  mockMapArea: { height: 200, backgroundColor: '#1e293b', marginTop: 20, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  mockMapText: { color: '#475569' },
  queueItem: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#1e293b' },
  queueName: { color: '#fff', fontSize: 16 },
  queueTime: { color: '#ff4d4f', fontSize: 16, fontWeight: 'bold' }
});
