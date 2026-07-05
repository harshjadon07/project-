import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  Switch, 
  TextInput,
  Image
} from 'react-native';
import { 
  User, 
  Key, 
  Database, 
  Globe, 
  Shield, 
  LogOut, 
  CloudLightning,
  ChevronRight
} from 'lucide-react-native';
import { Theme } from '../theme/theme';
import GlassCard from '../components/GlassCard';

export default function ProfileScreen({ navigateTo }) {
  const [darkMode, setDarkMode] = useState(true);
  
  // API credentials inputs
  const [neo4jUri, setNeo4jUri] = useState('neo4j+s://a8f4c91b.databases.neo4j.io');
  const [neo4jPass, setNeo4jPass] = useState('••••••••••••••••••••••••••••');
  const [firebaseKey, setFirebaseKey] = useState('AIzaSyA8B2C3D4E5F6G7H8I9J0K1L2M3N4O5');
  const [sarvamKey, setSarvamKey] = useState('sa-key-928d3bc47a8e910f2b3c');

  const handleLogout = () => {
    navigateTo('LOGIN');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <View style={styles.screenHeader}>
        <Text style={styles.title}>System Configurations</Text>
        <Text style={styles.subtitle}>Manage database connection keys, user environment variables, and authentication endpoints.</Text>
      </View>

      {/* User profile brief card */}
      <GlassCard style={styles.userBriefCard} padding={Theme.spacing.md}>
        <View style={styles.userRow}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' }} 
            style={styles.userAvatar} 
          />
          <View style={styles.userMeta}>
            <Text style={styles.userName}>Elena Rostova</Text>
            <Text style={styles.userRole}>Product Director • Admin Permissions</Text>
            <Text style={styles.orgLabel}>Enterprise Brain Org: ATLAS-CORE</Text>
          </View>
        </View>
      </GlassCard>

      {/* System Credentials settings (Neo4j, Firebase, Sarvam AI) */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Database & API Credentials</Text>
        <GlassCard padding={Theme.spacing.md}>
          
          <View style={styles.inputGroup}>
            <View style={styles.inputLabelRow}>
              <Database color={Theme.colors.primary} size={14} />
              <Text style={styles.inputLabel}>Neo4j AuraDB Connection URI</Text>
            </View>
            <TextInput
              style={styles.textInput}
              value={neo4jUri}
              onChangeText={setNeo4jUri}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.inputLabelRow}>
              <Key color={Theme.colors.primary} size={14} />
              <Text style={styles.inputLabel}>Neo4j AuraDB Password</Text>
            </View>
            <TextInput
              style={styles.textInput}
              value={neo4jPass}
              onChangeText={setNeo4jPass}
              secureTextEntry
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.inputLabelRow}>
              <Shield color={Theme.colors.secondary} size={14} />
              <Text style={styles.inputLabel}>Firebase Auth API Web Key</Text>
            </View>
            <TextInput
              style={styles.textInput}
              value={firebaseKey}
              onChangeText={setFirebaseKey}
              secureTextEntry
              autoCapitalize="none"
            />
          </View>

          <View style={[styles.inputGroup, { marginBottom: 0 }]}>
            <View style={styles.inputLabelRow}>
              <CloudLightning color={Theme.colors.accent} size={14} />
              <Text style={styles.inputLabel}>Sarvam AI Voice translation Key</Text>
            </View>
            <TextInput
              style={styles.textInput}
              value={sarvamKey}
              onChangeText={setSarvamKey}
              secureTextEntry
              autoCapitalize="none"
            />
          </View>

        </GlassCard>
      </View>

      {/* Basic UI settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>User Preferences</Text>
        <GlassCard padding={Theme.spacing.md}>
          
          <View style={styles.settingRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.settingLabel}>Dark Mode (Recommended)</Text>
              <Text style={styles.settingDesc}>Use low-intensity slate/purples for reduced eyestrain during data sweeps.</Text>
            </View>
            <Switch 
              value={darkMode} 
              onValueChange={setDarkMode}
              trackColor={{ false: '#16162F', true: Theme.colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={[styles.settingRow, { borderBottomWidth: 0 }]}>
            <View style={{ flex: 1 }}>
              <Text style={styles.settingLabel}>System Language</Text>
              <Text style={styles.settingDesc}>App translation for multi-national organizations.</Text>
            </View>
            <TouchableOpacity style={styles.dropdownBtn}>
              <Globe color={Theme.colors.textMuted} size={14} />
              <Text style={styles.dropdownText}>English (US)</Text>
              <ChevronRight color={Theme.colors.textDim} size={14} />
            </TouchableOpacity>
          </View>

        </GlassCard>
      </View>

      {/* Logout buttons */}
      <View style={styles.section}>
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <LogOut color="#FFFFFF" size={16} />
          <Text style={styles.logoutBtnText}>De-authorize & Log Out</Text>
        </TouchableOpacity>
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
  userBriefCard: {
    marginBottom: 20,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  userAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: Theme.colors.primary,
  },
  userMeta: {
    flex: 1,
  },
  userName: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.base,
    fontWeight: 'bold',
  },
  userRole: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.xs,
    marginTop: 2,
  },
  orgLabel: {
    color: Theme.colors.textDim,
    fontSize: 9,
    fontWeight: 'bold',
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
  inputGroup: {
    marginBottom: 16,
  },
  inputLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  inputLabel: {
    color: Theme.colors.textMuted,
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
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
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.glassBorder,
    gap: 12,
  },
  settingLabel: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.base,
    fontWeight: '600',
  },
  settingDesc: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.xs,
    marginTop: 4,
    lineHeight: 16,
  },
  dropdownBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    borderRadius: 8,
    height: 36,
    paddingHorizontal: 10,
    gap: 6,
  },
  dropdownText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Theme.colors.danger,
    borderRadius: Theme.roundness.medium,
    height: 48,
    gap: 8,
    shadowColor: Theme.colors.danger,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
  },
  logoutBtnText: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.base,
    fontWeight: 'bold',
  }
});
