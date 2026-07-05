import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  Switch, 
  TextInput 
} from 'react-native';
import { 
  Settings, 
  Users, 
  Database, 
  BookOpen, 
  Sliders, 
  ShieldCheck, 
  Activity,
  Award
} from 'lucide-react-native';
import { Theme } from '../theme/theme';
import GlassCard from '../components/GlassCard';

export default function AdminPanelScreen() {
  // Knowledge Policy Toggles
  const [policies, setPolicies] = useState({
    autoDeduplicate: true,
    realtimeSlackScan: true,
    spofScanning: true,
    cloudBackup: false
  });

  // Model settings
  const [model, setModel] = useState('GPT-4o (Cross-graph)');
  const [tokenLimit, setTokenLimit] = useState('4,096 tokens');
  const [logs, setLogs] = useState([
    { time: '09:42:01', service: 'Neo4j Commit', msg: 'Updated 26 node connections for Sarah Jenkins' },
    { time: '09:40:15', service: 'Slack Webhook', msg: 'Successfully parsed 12 messages from channel #deployments' },
    { time: '09:35:10', service: 'OCR Ingress', msg: 'Finished OCR ingestion for Kubernetes Setup Guide' },
    { time: '09:20:00', service: 'Firebase Auth', msg: 'Token check successful for corporate SSO' }
  ]);

  const togglePolicy = (key) => {
    setPolicies(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleClearLogs = () => {
    setLogs([]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <View style={styles.screenHeader}>
        <Text style={styles.title}>Admin Operations</Text>
        <Text style={styles.subtitle}>Configure Knowledge Policies, select AI models, and view transaction logs.</Text>
      </View>

      {/* Governance policy settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Knowledge & Governance Policies</Text>
        <GlassCard padding={Theme.spacing.md}>
          
          <View style={styles.toggleRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.toggleLabel}>Auto-Deduplicate Documents</Text>
              <Text style={styles.toggleDesc}>Semantically verify documents and prompt merge actions automatically.</Text>
            </View>
            <Switch 
              value={policies.autoDeduplicate} 
              onValueChange={() => togglePolicy('autoDeduplicate')}
              trackColor={{ false: '#16162F', true: Theme.colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={styles.toggleRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.toggleLabel}>Real-time App Analytics</Text>
              <Text style={styles.toggleDesc}>Parse Slack and MS Teams chats to detect corporate decisions on the fly.</Text>
            </View>
            <Switch 
              value={policies.realtimeSlackScan} 
              onValueChange={() => togglePolicy('realtimeSlackScan')}
              trackColor={{ false: '#16162F', true: Theme.colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={styles.toggleRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.toggleLabel}>SPOF Scanning</Text>
              <Text style={styles.toggleDesc}>Flag employees with isolated knowledge bases to engineer leadership.</Text>
            </View>
            <Switch 
              value={policies.spofScanning} 
              onValueChange={() => togglePolicy('spofScanning')}
              trackColor={{ false: '#16162F', true: Theme.colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={[styles.toggleRow, { borderBottomWidth: 0 }]}>
            <View style={{ flex: 1 }}>
              <Text style={styles.toggleLabel}>VPC Local Database Cache</Text>
              <Text style={styles.toggleDesc}>Maintain offline SQLite backup index for mobile client synchronizations.</Text>
            </View>
            <Switch 
              value={policies.cloudBackup} 
              onValueChange={() => togglePolicy('cloudBackup')}
              trackColor={{ false: '#16162F', true: Theme.colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>

        </GlassCard>
      </View>

      {/* AI Engine credentials configurations */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>AI Integration settings</Text>
        <GlassCard padding={Theme.spacing.md}>
          
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Selected Foundation LLM</Text>
            <View style={styles.selectBox}>
              <Text style={styles.selectText}>{model}</Text>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Dynamic Max Response Tokens</Text>
            <TextInput
              style={styles.textInput}
              value={tokenLimit}
              onChangeText={setTokenLimit}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Knowledge Graph Depth Scans</Text>
            <TextInput
              style={styles.textInput}
              value="3-levels (Adjacent relationships)"
              editable={false}
            />
          </View>

        </GlassCard>
      </View>

      {/* Audit Sync Logs */}
      <View style={styles.section}>
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Transaction Logs</Text>
          <TouchableOpacity onPress={handleClearLogs}>
            <Text style={styles.clearBtnText}>Clear History</Text>
          </TouchableOpacity>
        </View>

        <GlassCard padding={Theme.spacing.md}>
          {logs.length === 0 ? (
            <Text style={styles.emptyLogs}>No logs recorded.</Text>
          ) : (
            logs.map((log, idx) => (
              <View key={idx} style={styles.logRow}>
                <Text style={styles.logTime}>{log.time}</Text>
                <View style={styles.logMeta}>
                  <Text style={styles.logService}>{log.service}</Text>
                  <Text style={styles.logMsg}>{log.msg}</Text>
                </View>
              </View>
            ))
          )}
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
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.md,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.glassBorder,
    gap: 12,
  },
  toggleLabel: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.base,
    fontWeight: '600',
  },
  toggleDesc: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.xs,
    marginTop: 4,
    lineHeight: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    color: Theme.colors.textMuted,
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  selectBox: {
    backgroundColor: 'rgba(0,0,0,0.25)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    borderRadius: 8,
    height: 40,
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  selectText: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.sm,
  },
  textInput: {
    color: '#FFFFFF',
    backgroundColor: 'rgba(0,0,0,0.25)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    borderRadius: 8,
    height: 40,
    paddingHorizontal: 12,
    fontSize: Theme.typography.sizes.sm,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  clearBtnText: {
    color: Theme.colors.danger,
    fontSize: 12,
    fontWeight: '600',
  },
  emptyLogs: {
    color: Theme.colors.textDim,
    fontSize: 12,
    textAlign: 'center',
    paddingVertical: 20,
  },
  logRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.02)',
  },
  logTime: {
    color: Theme.colors.textDim,
    fontSize: 10,
    fontFamily: 'monospace',
    marginTop: 2,
  },
  logMeta: {
    flex: 1,
  },
  logService: {
    color: Theme.colors.primary,
    fontSize: 10,
    fontWeight: 'bold',
  },
  logMsg: {
    color: Theme.colors.textMuted,
    fontSize: 11,
    marginTop: 2,
  }
});
