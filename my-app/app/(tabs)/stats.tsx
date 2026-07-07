import React from 'react';
import { StyleSheet, Text, View, ScrollView, Dimensions } from 'react-native';
import { BarChart3, Flame, TrendingUp, CheckCircle } from 'lucide-react-native';
import { useTodos } from '../context/TodoContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function StatsScreen() {
  const { stats, theme, isDark } = useTodos();

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>Dashboard</Text>
          <View style={styles.statusBadge}><View style={styles.liveDot} /><Text style={styles.liveText}>LIVE UPDATES</Text></View>
        </View>

        {/* Main Score Glass Card */}
        <View style={[styles.scoreCard, { backgroundColor: theme.card }]}>
          <View style={styles.scoreInfo}>
            <Text style={styles.scoreLabel}>Productivity</Text>
            <Text style={[styles.scoreValue, { color: theme.text }]}>{stats?.efficiency || 0}%</Text>
          </View>
          <View style={styles.flameBg}>
            <Flame color="#F59E0B" size={32} fill="#F59E0B" />
          </View>
          <View style={styles.fullWidth}>
            <View style={[styles.progressBase, { backgroundColor: isDark ? '#334155' : '#E2E8F0' }]}>
              <View style={[styles.progressFill, { width: `${stats?.efficiency || 0}%` }]} />
            </View>
          </View>
        </View>

        {/* Stats Grid */}
        <View style={styles.gridRow}>
          <View style={[styles.miniCard, { backgroundColor: theme.card }]}>
            <CheckCircle color="#10B981" size={20} />
            <Text style={[styles.miniValue, { color: theme.text }]}>{stats?.total || 0}</Text>
            <Text style={styles.miniLabel}>Total Tasks</Text>
          </View>
          <View style={[styles.miniCard, { backgroundColor: '#6366F1' }]}>
            <BarChart3 color="#FFF" size={20} />
            <Text style={[styles.miniValue, { color: '#FFF' }]}>{stats?.focusTime || 0}m</Text>
            <Text style={[styles.miniLabel, { color: 'rgba(255,255,255,0.7)' }]}>Focused</Text>
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>Category Breakdown</Text>
        <View style={[styles.catCard, { backgroundColor: theme.card }]}>
          {(stats?.categories || []).map((cat: any) => (
            <View key={cat.label} style={styles.catRow}>
              <View style={styles.catLeading}>
                <View style={[styles.catDot, { backgroundColor: cat.color }]} />
                <Text style={[styles.catName, { color: theme.text }]}>{cat.label}</Text>
              </View>
              <Text style={[styles.catCount, { color: theme.text }]}>{cat.count} tasks</Text>
            </View>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { width: '100%', maxWidth: 600, alignSelf: 'center', padding: 25 },
  header: { paddingTop: 60, marginBottom: 30, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  title: { fontSize: 32, fontWeight: '900' },
  statusBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(16, 185, 129, 0.1)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, marginBottom: 8 },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#10B981' },
  liveText: { fontSize: 9, fontWeight: '900', color: '#10B981', letterSpacing: 0.5 },
  scoreCard: { padding: 30, borderRadius: 35, elevation: 5, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  scoreInfo: { flex: 1 },
  scoreLabel: { color: '#94A3B8', fontWeight: '700', fontSize: 13, letterSpacing: 1, marginBottom: 5 },
  scoreValue: { fontSize: 44, fontWeight: '900' },
  flameBg: { width: 60, height: 60, borderRadius: 30, backgroundColor: 'rgba(245, 158, 11, 0.1)', justifyContent: 'center', alignItems: 'center' },
  fullWidth: { width: '100%', marginTop: 25 },
  progressBase: { height: 8, borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#6366F1' },
  gridRow: { flexDirection: 'row', gap: 15, marginBottom: 30 },
  miniCard: { flex: 1, padding: 20, borderRadius: 25, elevation: 3 },
  miniValue: { fontSize: 22, fontWeight: '800', marginTop: 10 },
  miniLabel: { fontSize: 12, fontWeight: '600', color: '#94A3B8', marginTop: 2 },
  sectionTitle: { fontSize: 18, fontWeight: '800', marginBottom: 15, marginLeft: 5 },
  catCard: { padding: 25, borderRadius: 30, gap: 15 },
  catRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  catLeading: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  catDot: { width: 10, height: 10, borderRadius: 5 },
  catName: { fontWeight: '700', fontSize: 15 },
  catCount: { fontWeight: '800', fontSize: 14, opacity: 0.6 }
});