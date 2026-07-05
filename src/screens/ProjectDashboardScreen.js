import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  Image, 
  TextInput 
} from 'react-native';
import { 
  Search, 
  Briefcase, 
  Award, 
  AlertTriangle, 
  FileText, 
  Calendar, 
  GitBranch, 
  ChevronRight, 
  Users, 
  Cpu, 
  CheckSquare, 
  Play 
} from 'lucide-react-native';
import { Theme } from '../theme/theme';
import GlassCard from '../components/GlassCard';
import { MockDatabase } from '../data/mockData';

export default function ProjectDashboardScreen({ navigateTo, initialProjId }) {
  const [projects, setProjects] = useState(MockDatabase.projects);
  const [selectedProjId, setSelectedProjId] = useState(initialProjId || MockDatabase.projects[0].id);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (initialProjId) {
      setSelectedProjId(initialProjId);
    }
  }, [initialProjId]);

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.codeName.toLowerCase().includes(search.toLowerCase())
  );

  const selectedProj = projects.find(p => p.id === selectedProjId);

  // Health Score styling helper
  const getHealthColor = (score) => {
    if (score >= 85) return Theme.colors.accent;
    if (score >= 60) return Theme.colors.warning;
    return Theme.colors.danger;
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <View style={styles.screenHeader}>
        <Text style={styles.title}>Project Dashboard</Text>
        <Text style={styles.subtitle}>Track AI-compiled project health, member allocation, repository dependencies, and decisions.</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchBarRow}>
        <View style={styles.searchContainer}>
          <Search color={Theme.colors.textDim} size={16} />
          <TextInput 
            style={styles.searchInput} 
            placeholder="Search projects by name..." 
            placeholderTextColor={Theme.colors.textDim}
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      <View style={styles.splitLayout}>
        {/* Left: Project List */}
        <View style={styles.listSection}>
          <Text style={styles.sectionTitle}>Active Initiatives</Text>
          {filteredProjects.map((proj) => {
            const isSelected = selectedProjId === proj.id;
            const healthColor = getHealthColor(proj.healthScore);
            return (
              <TouchableOpacity 
                key={proj.id} 
                style={[styles.projItem, isSelected && styles.projItemActive]}
                onPress={() => setSelectedProjId(proj.id)}
              >
                <View style={[styles.projIconBg, { borderColor: healthColor }]}>
                  <Briefcase color={healthColor} size={16} />
                </View>
                <View style={styles.projMeta}>
                  <Text style={styles.projName}>{proj.name}</Text>
                  <Text style={styles.projDetailsText}>{proj.codeName} • {proj.openTasks} Tasks Open</Text>
                </View>
                <View style={[styles.healthLabelBadge, { backgroundColor: healthColor + '1A', borderColor: healthColor }]}>
                  <Text style={[styles.healthLabelText, { color: healthColor }]}>{proj.healthScore}%</Text>
                </View>
                <ChevronRight color={Theme.colors.textDim} size={16} />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Right: Rich Details Dashboard */}
        {selectedProj && (
          <GlassCard style={styles.detailsCard} active={true}>
            <View style={styles.detailsHeader}>
              <View style={[styles.detailsIconOuter, { borderColor: getHealthColor(selectedProj.healthScore) }]}>
                <Briefcase color={getHealthColor(selectedProj.healthScore)} size={24} />
              </View>
              <View style={styles.detailsMeta}>
                <Text style={styles.detailsTitle}>{selectedProj.name} ({selectedProj.codeName})</Text>
                <Text style={styles.detailsDesc}>{selectedProj.description}</Text>
              </View>
            </View>

            {/* Health Score Summary */}
            <View style={styles.healthStatusBanner}>
              <Cpu color={getHealthColor(selectedProj.healthScore)} size={16} />
              <Text style={styles.healthStatusText}>
                AI Health Diagnosis: <Text style={{ fontWeight: 'bold', color: getHealthColor(selectedProj.healthScore) }}>
                  {selectedProj.healthScore >= 85 ? 'Healthy Stability' : selectedProj.healthScore >= 60 ? 'Moderate Alert' : 'Critical Danger'} ({selectedProj.healthScore}%)
                </Text>
              </Text>
            </View>

            {/* Members Allocation */}
            <View style={styles.detailSec}>
              <Text style={styles.secHeading}>Allocated Team Members</Text>
              <View style={styles.membersRow}>
                {selectedProj.members.map(empId => {
                  const emp = MockDatabase.employees.find(e => e.id === empId);
                  if (!emp) return null;
                  return (
                    <TouchableOpacity 
                      key={empId} 
                      style={styles.memberChip}
                      onPress={() => navigateTo('EMPLOYEE_PROFILES', { empId })}
                    >
                      <Image source={{ uri: emp.avatar }} style={styles.memberAvatar} />
                      <View>
                        <Text style={styles.memberName}>{emp.name}</Text>
                        <Text style={styles.memberRole}>{emp.role.split(' ')[0]}</Text>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {/* Connected Repos */}
            <View style={styles.detailSec}>
              <Text style={styles.secHeading}>Linked Repositories</Text>
              {selectedProj.repos.map((repo, idx) => (
                <View key={idx} style={styles.repoRow}>
                  <GitBranch color={Theme.colors.secondary} size={14} />
                  <Text style={styles.repoText} numberOfLines={1}>{repo}</Text>
                </View>
              ))}
            </View>

            {/* Project Dependencies */}
            <View style={styles.detailSec}>
              <Text style={styles.secHeading}>Technical Dependencies</Text>
              <View style={styles.dependenciesBox}>
                <Text style={styles.dependenciesText}>{selectedProj.dependencies}</Text>
              </View>
            </View>

            {/* Project Risks */}
            <View style={styles.detailSec}>
              <Text style={styles.secHeading}>Active Risks & Blockers</Text>
              {selectedProj.risks.map((risk, idx) => (
                <View key={idx} style={styles.riskItem}>
                  <AlertTriangle color={Theme.colors.danger} size={14} style={{ marginTop: 2 }} />
                  <Text style={styles.riskItemText}>{risk}</Text>
                </View>
              ))}
            </View>

            {/* Decisions */}
            <View style={styles.detailSec}>
              <Text style={styles.secHeading}>Recent Decisions Log</Text>
              {selectedProj.decisions.map((dec, idx) => (
                <View key={idx} style={styles.decisionItem}>
                  <Play color={Theme.colors.accent} size={8} style={{ marginTop: 6 }} />
                  <Text style={styles.decisionText}>{dec}</Text>
                </View>
              ))}
            </View>
          </GlassCard>
        )}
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
    paddingBottom: 100,
  },
  screenHeader: {
    marginBottom: 20,
  },
  title: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.xl,
    fontWeight: 'bold',
  },
  subtitle: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.sm,
    marginTop: 4,
  },
  searchBarRow: {
    marginBottom: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 15, 30, 0.65)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    borderRadius: Theme.roundness.medium,
    height: 40,
    paddingHorizontal: 12,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.sm,
    height: '100%',
    marginLeft: 8,
  },
  splitLayout: {
    gap: 16,
  },
  listSection: {
    gap: 8,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.md,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  projItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: Theme.roundness.medium,
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    gap: 12,
  },
  projItemActive: {
    backgroundColor: 'rgba(59, 130, 246, 0.08)',
    borderColor: Theme.colors.secondary,
  },
  projIconBg: {
    width: 32,
    height: 32,
    borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderWidth: 1.2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  projMeta: {
    flex: 1,
  },
  projName: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.base,
    fontWeight: '600',
  },
  projDetailsText: {
    color: Theme.colors.textDim,
    fontSize: Theme.typography.sizes.xs,
    marginTop: 2,
  },
  healthLabelBadge: {
    borderWidth: 1,
    borderRadius: 4,
    paddingVertical: 2,
    paddingHorizontal: 6,
    marginRight: 6,
  },
  healthLabelText: {
    fontSize: Theme.typography.sizes.xs,
    fontWeight: 'bold',
  },
  detailsCard: {
    marginTop: 8,
  },
  detailsHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    gap: 12,
  },
  detailsIconOuter: {
    width: 44,
    height: 44,
    borderRadius: 8,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.02)',
  },
  detailsMeta: {
    flex: 1,
  },
  detailsTitle: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.md,
    fontWeight: 'bold',
  },
  detailsDesc: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.sm,
    marginTop: 4,
    lineHeight: 18,
  },
  healthStatusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    borderRadius: Theme.roundness.medium,
    padding: 10,
    marginBottom: 16,
  },
  healthStatusText: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.sm,
  },
  detailSec: {
    borderTopWidth: 1,
    borderColor: Theme.colors.glassBorder,
    paddingTop: 12,
    marginTop: 12,
  },
  secHeading: {
    color: Theme.colors.textMuted,
    fontSize: 11,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  membersRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  memberChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 8,
    gap: 8,
  },
  memberAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
  },
  memberName: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  memberRole: {
    color: Theme.colors.textDim,
    fontSize: 8,
  },
  repoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  repoText: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.sm,
  },
  dependenciesBox: {
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    borderRadius: 8,
    padding: 10,
  },
  dependenciesText: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.sm,
    lineHeight: 18,
  },
  riskItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 6,
  },
  riskItemText: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.sm,
    lineHeight: 18,
    flex: 1,
  },
  decisionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 6,
  },
  decisionText: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.sm,
    lineHeight: 18,
    flex: 1,
  }
});
