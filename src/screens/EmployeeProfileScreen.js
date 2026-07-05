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
  Mail, 
  Briefcase, 
  Award, 
  AlertTriangle, 
  FileText, 
  Calendar, 
  CheckSquare, 
  UserPlus,
  ChevronRight
} from 'lucide-react-native';
import { Theme } from '../theme/theme';
import GlassCard from '../components/GlassCard';
import { MockDatabase } from '../data/mockData';

export default function EmployeeProfileScreen({ navigateTo, initialEmpId }) {
  const [employees, setEmployees] = useState(MockDatabase.employees);
  const [selectedEmpId, setSelectedEmpId] = useState(initialEmpId || MockDatabase.employees[0].id);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (initialEmpId) {
      setSelectedEmpId(initialEmpId);
    }
  }, [initialEmpId]);

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(search.toLowerCase()) ||
    emp.role.toLowerCase().includes(search.toLowerCase())
  );

  const selectedEmp = employees.find(e => e.id === selectedEmpId);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <View style={styles.screenHeader}>
        <Text style={styles.title}>Knowledge Profiles</Text>
        <Text style={styles.subtitle}>Audit team expertise, single points of failure, and active assignments.</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchBarRow}>
        <View style={styles.searchContainer}>
          <Search color={Theme.colors.textDim} size={16} />
          <TextInput 
            style={styles.searchInput} 
            placeholder="Search directory by name or role..." 
            placeholderTextColor={Theme.colors.textDim}
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      <View style={styles.splitLayout}>
        {/* Left: Employee directory */}
        <View style={styles.listSection}>
          <Text style={styles.sectionTitle}>Employee Directory</Text>
          {filteredEmployees.map((emp) => {
            const isSelected = selectedEmpId === emp.id;
            return (
              <TouchableOpacity 
                key={emp.id} 
                style={[styles.empItem, isSelected && styles.empItemActive]}
                onPress={() => setSelectedEmpId(emp.id)}
              >
                <Image source={{ uri: emp.avatar }} style={styles.empAvatar} />
                <View style={styles.empMeta}>
                  <Text style={styles.empName}>{emp.name}</Text>
                  <Text style={styles.empRole}>{emp.role}</Text>
                </View>
                {emp.isSPOF && (
                  <View style={styles.badgeDanger}>
                    <Text style={styles.badgeText}>SPOF</Text>
                  </View>
                )}
                <ChevronRight color={Theme.colors.textDim} size={16} />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Right: Rich details profile card */}
        {selectedEmp && (
          <GlassCard style={styles.detailsCard} active={true}>
            {/* Header info */}
            <View style={styles.profileHeader}>
              <Image source={{ uri: selectedEmp.avatar }} style={styles.profileAvatarLarge} />
              <View style={styles.profileMetaLarge}>
                <Text style={styles.profileNameLarge}>{selectedEmp.name}</Text>
                <Text style={styles.profileRoleLarge}>{selectedEmp.role}</Text>
                <Text style={styles.profileTeamLarge}>{selectedEmp.team} • reports to {selectedEmp.manager.split(' ')[0]}</Text>
                
                <View style={styles.contactRow}>
                  <Mail color={Theme.colors.textMuted} size={12} />
                  <Text style={styles.contactText}>{selectedEmp.email}</Text>
                </View>
              </View>
            </View>

            {/* SPOF warning banner */}
            {selectedEmp.isSPOF && (
              <View style={styles.alertSPOF}>
                <AlertTriangle color={Theme.colors.danger} size={18} style={{ marginTop: 2 }} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.alertSPOFTitle}>Single Point of Failure Alert</Text>
                  <Text style={styles.alertSPOFText}>{selectedEmp.spofReason}</Text>
                </View>
              </View>
            )}

            {/* Metrics cards row */}
            <View style={styles.metricsRow}>
              <View style={styles.metricItem}>
                <Award color={Theme.colors.accent} size={16} />
                <Text style={styles.metricVal}>{selectedEmp.expertiseScore}/100</Text>
                <Text style={styles.metricLabel}>Expertise Rating</Text>
              </View>

              <View style={[styles.metricItem, selectedEmp.isSPOF && { borderColor: 'rgba(239, 68, 68, 0.25)' }]}>
                <AlertTriangle color={selectedEmp.isSPOF ? Theme.colors.danger : Theme.colors.warning} size={16} />
                <Text style={[styles.metricVal, selectedEmp.isSPOF && { color: Theme.colors.danger }]}>{selectedEmp.knowledgeRiskScore}%</Text>
                <Text style={styles.metricLabel}>Knowledge Risk</Text>
              </View>
            </View>

            {/* Skills */}
            <View style={styles.detailSec}>
              <Text style={styles.secTitle}>Core Capabilities</Text>
              <View style={styles.skillsRow}>
                {selectedEmp.skills.map(skill => (
                  <View key={skill} style={styles.skillChip}>
                    <Text style={styles.skillText}>{skill}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Projects */}
            <View style={styles.detailSec}>
              <Text style={styles.secTitle}>Assigned Projects</Text>
              {selectedEmp.projectsConnected.map(projId => {
                const proj = MockDatabase.projects.find(p => p.id === projId);
                if (!proj) return null;
                return (
                  <TouchableOpacity 
                    key={projId} 
                    style={styles.projectBtn}
                    onPress={() => navigateTo('PROJECT_DASHBOARD', { projId })}
                  >
                    <Briefcase color={Theme.colors.secondary} size={14} />
                    <View style={{ flex: 1 }}>
                      <Text style={styles.projBtnTitle}>{proj.name} ({proj.codeName})</Text>
                      <Text style={styles.projBtnDesc} numberOfLines={1}>{proj.description}</Text>
                    </View>
                    <ChevronRight color={Theme.colors.textDim} size={14} />
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Documents Created */}
            <View style={styles.detailSec}>
              <Text style={styles.secTitle}>Indexed Documents</Text>
              {selectedEmp.documentsCreated.map(docId => {
                const doc = MockDatabase.documents.find(d => d.id === docId);
                if (!doc) return null;
                return (
                  <TouchableOpacity 
                    key={docId} 
                    style={styles.docBtn}
                    onPress={() => navigateTo('DOC_CENTER', { docId })}
                  >
                    <FileText color="#EC4899" size={14} />
                    <Text style={styles.docBtnTitle} numberOfLines={1}>{doc.title}</Text>
                    <ChevronRight color={Theme.colors.textDim} size={14} />
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Current Tasks */}
            <View style={styles.detailSec}>
              <Text style={styles.secTitle}>Active Workload</Text>
              {selectedEmp.currentTasks.map((task, idx) => (
                <View key={idx} style={styles.taskRow}>
                  <CheckSquare color={Theme.colors.primary} size={14} style={{ marginTop: 2 }} />
                  <Text style={styles.taskText}>{task}</Text>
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
  empItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: Theme.roundness.medium,
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    gap: 10,
  },
  empItemActive: {
    backgroundColor: 'rgba(139, 92, 246, 0.08)',
    borderColor: Theme.colors.primary,
  },
  empAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
  },
  empMeta: {
    flex: 1,
  },
  empName: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.base,
    fontWeight: '600',
  },
  empRole: {
    color: Theme.colors.textDim,
    fontSize: Theme.typography.sizes.xs,
    marginTop: 2,
  },
  badgeDanger: {
    backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1,
    borderColor: Theme.colors.danger,
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: 4,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: 'bold',
  },
  detailsCard: {
    marginTop: 8,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  profileAvatarLarge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1.5,
    borderColor: Theme.colors.primary,
  },
  profileMetaLarge: {
    flex: 1,
  },
  profileNameLarge: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.md,
    fontWeight: 'bold',
  },
  profileRoleLarge: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.sm,
    marginTop: 2,
  },
  profileTeamLarge: {
    color: Theme.colors.textDim,
    fontSize: Theme.typography.sizes.xs,
    marginTop: 2,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
  },
  contactText: {
    color: Theme.colors.textDim,
    fontSize: 10,
  },
  alertSPOF: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(239, 68, 68, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.25)',
    borderRadius: Theme.roundness.medium,
    padding: 10,
    marginBottom: 16,
    gap: 8,
  },
  alertSPOFTitle: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.sm,
    fontWeight: 'bold',
  },
  alertSPOFText: {
    color: '#FCA5A5',
    fontSize: 11,
    lineHeight: 16,
    marginTop: 2,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  metricItem: {
    flex: 1,
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    borderRadius: 8,
    padding: 8,
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.01)',
  },
  metricVal: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.md,
    fontWeight: 'bold',
    marginTop: 4,
  },
  metricLabel: {
    color: Theme.colors.textDim,
    fontSize: 9,
    marginTop: 2,
  },
  detailSec: {
    borderTopWidth: 1,
    borderColor: Theme.colors.glassBorder,
    paddingTop: 12,
    marginTop: 12,
  },
  secTitle: {
    color: Theme.colors.textMuted,
    fontSize: 11,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  skillsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  skillChip: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  skillText: {
    color: Theme.colors.textMuted,
    fontSize: 10,
  },
  projectBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255,255,255,0.01)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    borderRadius: 6,
    padding: 8,
    marginBottom: 6,
  },
  projBtnTitle: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
  projBtnDesc: {
    color: Theme.colors.textDim,
    fontSize: 9,
    marginTop: 2,
  },
  docBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255,255,255,0.01)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    borderRadius: 6,
    padding: 8,
    marginBottom: 6,
  },
  docBtnTitle: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '500',
    flex: 1,
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginBottom: 6,
  },
  taskText: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.sm,
    lineHeight: 18,
    flex: 1,
  }
});
