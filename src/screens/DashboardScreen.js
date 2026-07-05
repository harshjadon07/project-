import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  Image 
} from 'react-native';
import { 
  Search, 
  Users, 
  Layers, 
  FileText, 
  Activity, 
  AlertTriangle, 
  Upload, 
  MessageSquare, 
  Mic, 
  Network, 
  ArrowRight,
  TrendingUp,
  Cpu
} from 'lucide-react-native';
import { Theme } from '../theme/theme';
import GlassCard from '../components/GlassCard';
import { MockDatabase } from '../data/mockData';

export default function DashboardScreen({ navigateTo }) {
  const [searchQuery, setSearchQuery] = useState('');

  const examples = [
    "How does our deployment pipeline work?",
    "Who worked on Project Atlas?",
    "What API authenticates payment?"
  ];

  const handleSearchSubmit = () => {
    if (!searchQuery.trim()) return;
    navigateTo('CHAT', { query: searchQuery });
  };

  const handleExampleClick = (query) => {
    navigateTo('CHAT', { query });
  };

  const activeSPOFEmployees = MockDatabase.employees.filter(emp => emp.isSPOF);
  const totalDocs = MockDatabase.documents.length;
  const connectedAppsCount = MockDatabase.connectedApps.filter(app => app.status === 'Synced' || app.status === 'Syncing').length;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      {/* Search Header Banner */}
      <View style={styles.searchHeader}>
        <Text style={styles.titleHeader}>KnowledgeGraph <Text style={{ color: Theme.colors.primary }}>AI</Text></Text>
        <Text style={styles.subtitleHeader}>Command your organization's collective intelligence.</Text>

        <View style={styles.searchContainer}>
          <Search color={Theme.colors.textDim} size={20} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Ask anything (documents, people, codebases, decisions)..."
            placeholderTextColor={Theme.colors.textDim}
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearchSubmit}
            returnKeyType="search"
          />
          <TouchableOpacity style={styles.searchBtn} onPress={handleSearchSubmit}>
            <ArrowRight color="#FFFFFF" size={16} />
          </TouchableOpacity>
        </View>

        <View style={styles.examplesRow}>
          <Text style={styles.examplesLabel}>Examples:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.examplesList}>
            {examples.map((item, idx) => (
              <TouchableOpacity key={idx} style={styles.exampleTag} onPress={() => handleExampleClick(item)}>
                <Text style={styles.exampleTagText}>"{item}"</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>

      {/* KPI Cards Grid */}
      <View style={styles.statsGrid}>
        <GlassCard style={styles.statCard} padding={Theme.spacing.sm}>
          <View style={styles.statHeader}>
            <Text style={styles.statLabel}>Total Employees</Text>
            <Users color={Theme.colors.primary} size={18} />
          </View>
          <Text style={styles.statVal}>{MockDatabase.employees.length}</Text>
          <Text style={styles.statTrend}><TrendingUp color={Theme.colors.accent} size={10} /> +1 this month</Text>
        </GlassCard>

        <GlassCard style={styles.statCard} padding={Theme.spacing.sm}>
          <View style={styles.statHeader}>
            <Text style={styles.statLabel}>Connected Apps</Text>
            <Layers color={Theme.colors.secondary} size={18} />
          </View>
          <Text style={styles.statVal}>{connectedAppsCount}</Text>
          <Text style={styles.statTrend}><Text style={{ color: Theme.colors.accent }}>{MockDatabase.connectedApps.length} available</Text></Text>
        </GlassCard>

        <GlassCard style={styles.statCard} padding={Theme.spacing.sm}>
          <View style={styles.statHeader}>
            <Text style={styles.statLabel}>Knowledge Nodes</Text>
            <Network color={Theme.colors.accent} size={18} />
          </View>
          <Text style={styles.statVal}>{MockDatabase.graphData.nodes.length}</Text>
          <Text style={styles.statTrend}><TrendingUp color={Theme.colors.accent} size={10} /> 36 relationships</Text>
        </GlassCard>

        <GlassCard style={styles.statCard} padding={Theme.spacing.sm}>
          <View style={styles.statHeader}>
            <Text style={styles.statLabel}>Indexed Files</Text>
            <FileText color="#EC4899" size={18} />
          </View>
          <Text style={styles.statVal}>{totalDocs}</Text>
          <Text style={styles.statTrend}><Text style={{ color: Theme.colors.accent }}>2 pending OCR</Text></Text>
        </GlassCard>
      </View>

      {/* Quick Actions Panel */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Operations</Text>
        <View style={styles.actionGrid}>
          <TouchableOpacity style={styles.actionBtn} onPress={() => navigateTo('DOC_CENTER')}>
            <View style={[styles.actionIconBg, { backgroundColor: 'rgba(236, 72, 153, 0.15)' }]}>
              <Upload color="#EC4899" size={20} />
            </View>
            <Text style={styles.actionLabel}>Upload Doc</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn} onPress={() => navigateTo('CHAT')}>
            <View style={[styles.actionIconBg, { backgroundColor: 'rgba(139, 92, 246, 0.15)' }]}>
              <MessageSquare color={Theme.colors.primary} size={20} />
            </View>
            <Text style={styles.actionLabel}>Ask AI</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn} onPress={() => navigateTo('MEETING_INTEL')}>
            <View style={[styles.actionIconBg, { backgroundColor: 'rgba(16, 185, 129, 0.15)' }]}>
              <Mic color={Theme.colors.accent} size={20} />
            </View>
            <Text style={styles.actionLabel}>Record Meeting</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn} onPress={() => navigateTo('GRAPH')}>
            <View style={[styles.actionIconBg, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
              <Network color={Theme.colors.secondary} size={20} />
            </View>
            <Text style={styles.actionLabel}>View Graph</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Critical Risks panel */}
      <View style={styles.section}>
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Critical Knowledge Risks</Text>
          <View style={styles.riskBadge}>
            <AlertTriangle color={Theme.colors.danger} size={12} />
            <Text style={styles.riskBadgeText}>{activeSPOFEmployees.length} High Risks</Text>
          </View>
        </View>

        {activeSPOFEmployees.map((emp) => (
          <GlassCard key={emp.id} style={styles.riskCard} active={true} padding={Theme.spacing.md}>
            <View style={styles.riskCardHeader}>
              <Image source={{ uri: emp.avatar }} style={styles.riskAvatar} />
              <View style={styles.riskMeta}>
                <Text style={styles.riskName}>{emp.name}</Text>
                <Text style={styles.riskRole}>{emp.role} • {emp.team}</Text>
              </View>
              <View style={styles.riskScoreBadge}>
                <Text style={styles.riskScoreText}>{emp.knowledgeRiskScore}% SPOF</Text>
              </View>
            </View>
            <Text style={styles.riskDesc}>{emp.spofReason}</Text>
            <View style={styles.riskActionRow}>
              <Text style={styles.riskMitigation}>Mitigation: Document cluster failovers & assign shadow engineer.</Text>
              <TouchableOpacity style={styles.profileLink} onPress={() => navigateTo('EMPLOYEE_PROFILES', { empId: emp.id })}>
                <Text style={styles.profileLinkText}>View Profile</Text>
              </TouchableOpacity>
            </View>
          </GlassCard>
        ))}
      </View>

      {/* Recent Activity Logs */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Activity Feed</Text>
        <GlassCard style={styles.activityFeed}>
          <View style={styles.activityItem}>
            <View style={styles.activityDot} />
            <View style={styles.activityContent}>
              <Text style={styles.activityText}>
                <Text style={styles.activityUser}>Sarah Jenkins</Text> updated doc <Text style={styles.activityHighlight}>Kubernetes Multi-Region Setup Guide v2.pdf</Text>
              </Text>
              <Text style={styles.activityTime}>2 hours ago</Text>
            </View>
          </View>

          <View style={styles.activityItem}>
            <View style={styles.activityDot} />
            <View style={styles.activityContent}>
              <Text style={styles.activityText}>
                <Text style={styles.activityUser}>Slack Sync</Text> completed index update for channel <Text style={styles.activityHighlight}>#ops-deployments</Text>
              </Text>
              <Text style={styles.activityTime}>4 hours ago</Text>
            </View>
          </View>

          <View style={styles.activityItem}>
            <View style={styles.activityDot} />
            <View style={styles.activityContent}>
              <Text style={styles.activityText}>
                <Text style={styles.activityUser}>Meeting Intelligence</Text> auto-summarized meeting <Text style={styles.activityHighlight}>Payment Gateway key rotation</Text> & generated 2 actions
              </Text>
              <Text style={styles.activityTime}>Yesterday</Text>
            </View>
          </View>
        </GlassCard>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07070E',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100, // accommodate bottom tab bar
  },
  searchHeader: {
    marginBottom: 24,
    marginTop: 8,
  },
  titleHeader: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.xl,
    fontWeight: 'bold',
  },
  subtitleHeader: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.sm,
    marginTop: 4,
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 15, 30, 0.65)',
    borderWidth: 1.2,
    borderColor: Theme.colors.glassBorder,
    borderRadius: Theme.roundness.medium,
    height: 52,
    paddingHorizontal: 12,
    shadowColor: Theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.base,
    height: '100%',
  },
  searchBtn: {
    width: 32,
    height: 32,
    borderRadius: Theme.roundness.small,
    backgroundColor: Theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  examplesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  examplesLabel: {
    color: Theme.colors.textDim,
    fontSize: Theme.typography.sizes.xs,
    marginRight: 6,
  },
  examplesList: {
    flex: 1,
  },
  exampleTag: {
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    borderRadius: Theme.roundness.full,
    paddingVertical: 4,
    paddingHorizontal: 10,
    marginRight: 8,
  },
  exampleTagText: {
    color: Theme.colors.textMuted,
    fontSize: 11,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  statLabel: {
    color: Theme.colors.textMuted,
    fontSize: 11,
    fontWeight: '600',
  },
  statVal: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.xl,
    fontWeight: 'bold',
  },
  statTrend: {
    fontSize: 10,
    color: Theme.colors.textDim,
    marginTop: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.md,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  actionGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  actionBtn: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderWidth: 1.2,
    borderColor: Theme.colors.glassBorder,
    borderRadius: Theme.roundness.large,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionIconBg: {
    width: 44,
    height: 44,
    borderRadius: Theme.roundness.medium,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionLabel: {
    color: Theme.colors.textMuted,
    fontSize: 11,
    fontWeight: '600',
  },
  riskBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.25)',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: Theme.roundness.full,
  },
  riskBadgeText: {
    color: Theme.colors.danger,
    fontSize: 10,
    fontWeight: 'bold',
  },
  riskCard: {
    marginBottom: 12,
  },
  riskCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  riskAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    marginRight: 10,
    borderWidth: 1,
    borderColor: Theme.colors.danger,
  },
  riskMeta: {
    flex: 1,
  },
  riskName: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.base,
    fontWeight: 'bold',
  },
  riskRole: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.xs,
  },
  riskScoreBadge: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: Theme.colors.danger,
  },
  riskScoreText: {
    color: Theme.colors.danger,
    fontSize: 10,
    fontWeight: 'bold',
  },
  riskDesc: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.sm,
    lineHeight: 18,
    marginBottom: 10,
  },
  riskActionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: Theme.colors.glassBorder,
    paddingTop: 10,
  },
  riskMitigation: {
    color: Theme.colors.warning,
    fontSize: 10,
    flex: 1,
    marginRight: 10,
  },
  profileLink: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 4,
  },
  profileLinkText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  activityFeed: {
    padding: Theme.spacing.md,
  },
  activityItem: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  activityDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Theme.colors.secondary,
    marginTop: 6,
  },
  activityContent: {
    flex: 1,
  },
  activityText: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.sm,
    lineHeight: 18,
  },
  activityUser: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  activityHighlight: {
    color: Theme.colors.secondary,
    fontWeight: '500',
  },
  activityTime: {
    color: Theme.colors.textDim,
    fontSize: 10,
    marginTop: 4,
  }
});
