import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  ActivityIndicator,
  Alert 
} from 'react-native';
import { 
  MessageSquare, 
  MessageCircle, 
  GitBranch, 
  CheckSquare, 
  BookOpen, 
  FileText, 
  Compass, 
  Mail, 
  Calendar,
  Check,
  RefreshCw,
  Zap,
  ZapOff
} from 'lucide-react-native';
import { Theme } from '../theme/theme';
import GlassCard from '../components/GlassCard';
import { MockDatabase } from '../data/mockData';

// Dynamic Lucide components resolver
const getAppIcon = (name) => {
  switch (name) {
    case 'Slack': return MessageSquare;
    case 'Microsoft Teams': return MessageCircle;
    case 'GitHub': return GitBranch;
    case 'Jira': return CheckSquare;
    case 'Notion': return BookOpen;
    case 'Google Drive': return FileText;
    case 'Confluence': return Compass;
    default: return Compass;
  }
};

export default function ConnectedAppsScreen() {
  const [apps, setApps] = useState(MockDatabase.connectedApps);
  const [syncingAppId, setSyncingAppId] = useState(null);

  const handleSync = (appId) => {
    setSyncingAppId(appId);
    
    // Simulate App sync process
    setTimeout(() => {
      setApps(prev => prev.map(app => {
        if (app.id === appId) {
          return {
            ...app,
            status: 'Synced',
            syncTime: 'Just now',
            docsImported: app.docsImported + Math.floor(Math.random() * 25 + 5)
          };
        }
        return app;
      }));
      setSyncingAppId(null);
    }, 1500);
  };

  const handleToggleConnection = (appId, currentStatus) => {
    if (currentStatus === 'Disconnected') {
      // Connect app
      setApps(prev => prev.map(app => {
        if (app.id === appId) {
          return {
            ...app,
            status: 'Syncing',
            syncTime: 'Syncing details...'
          };
        }
        return app;
      }));
      // trigger immediate sync
      setTimeout(() => {
        setApps(prev => prev.map(app => {
          if (app.id === appId) {
            return {
              ...app,
              status: 'Synced',
              syncTime: '1 min ago',
              docsImported: Math.floor(Math.random() * 100 + 10)
            };
          }
          return app;
        }));
      }, 2000);
    } else {
      // Disconnect app
      setApps(prev => prev.map(app => {
        if (app.id === appId) {
          return {
            ...app,
            status: 'Disconnected',
            syncTime: 'Never',
            docsImported: 0
          };
        }
        return app;
      }));
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <View style={styles.screenHeader}>
        <Text style={styles.title}>Connected Integrations</Text>
        <Text style={styles.subtitle}>Connect corporate data vaults. The AI pipeline parses conversations and edits automatically.</Text>
      </View>

      <View style={styles.appsGrid}>
        {apps.map((app) => {
          const IconComp = getAppIcon(app.name);
          const isAppSyncing = syncingAppId === app.id || app.status === 'Syncing';
          const isConnected = app.status !== 'Disconnected';

          return (
            <GlassCard key={app.id} style={styles.appCard} active={isConnected && !isAppSyncing}>
              <View style={styles.cardHeader}>
                <View style={[styles.iconBg, !isConnected && styles.iconBgDisabled]}>
                  <IconComp color={isConnected ? Theme.colors.primary : Theme.colors.textDim} size={22} />
                </View>
                <View style={styles.meta}>
                  <Text style={styles.appName}>{app.name}</Text>
                  <Text style={styles.appSyncTime}>Last synced: {app.syncTime}</Text>
                </View>
                <View style={[
                  styles.statusBadge, 
                  app.status === 'Synced' ? styles.statusSynced :
                  app.status === 'Syncing' ? styles.statusSyncing : styles.statusDisconnected
                ]}>
                  <Text style={[
                    styles.statusText,
                    app.status === 'Synced' ? { color: Theme.colors.accent } :
                    app.status === 'Syncing' ? { color: Theme.colors.warning } : { color: Theme.colors.textDim }
                  ]}>
                    {app.status}
                  </Text>
                </View>
              </View>

              <View style={styles.cardDivider} />

              <View style={styles.cardDetailsRow}>
                <View>
                  <Text style={styles.detailLabel}>Documents Sync</Text>
                  <Text style={styles.detailVal}>{isConnected ? `${app.docsImported} files` : '—'}</Text>
                </View>

                <View style={styles.actionsRow}>
                  {isConnected && (
                    <TouchableOpacity 
                      style={[styles.actionBtn, styles.syncBtn]} 
                      onPress={() => handleSync(app.id)}
                      disabled={isAppSyncing}
                    >
                      {isAppSyncing && syncingAppId === app.id ? (
                        <ActivityIndicator size="small" color="#FFFFFF" />
                      ) : (
                        <>
                          <RefreshCw color="#FFFFFF" size={12} />
                          <Text style={styles.actionBtnText}>Sync Now</Text>
                        </>
                      )}
                    </TouchableOpacity>
                  )}

                  <TouchableOpacity 
                    style={[styles.actionBtn, isConnected ? styles.disconnectBtn : styles.connectBtn]} 
                    onPress={() => handleToggleConnection(app.id, app.status)}
                    disabled={isAppSyncing && syncingAppId !== app.id}
                  >
                    {isConnected ? (
                      <>
                        <ZapOff color={Theme.colors.danger} size={12} />
                        <Text style={[styles.actionBtnText, { color: Theme.colors.danger }]}>Disconnect</Text>
                      </>
                    ) : (
                      <>
                        <Zap color="#FFFFFF" size={12} />
                        <Text style={styles.actionBtnText}>Connect</Text>
                      </>
                    )}
                  </TouchableOpacity>
                </View>
              </View>
            </GlassCard>
          );
        })}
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
  appsGrid: {
    gap: 12,
  },
  appCard: {
    width: '100%',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBg: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: 'rgba(139, 92, 246, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconBgDisabled: {
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderColor: Theme.colors.glassBorder,
  },
  meta: {
    flex: 1,
  },
  appName: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.base,
    fontWeight: 'bold',
  },
  appSyncTime: {
    color: Theme.colors.textDim,
    fontSize: Theme.typography.sizes.xs,
    marginTop: 2,
  },
  statusBadge: {
    borderWidth: 1,
    borderRadius: 4,
    paddingVertical: 2,
    paddingHorizontal: 6,
  },
  statusSynced: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderColor: Theme.colors.accent,
  },
  statusSyncing: {
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    borderColor: Theme.colors.warning,
  },
  statusDisconnected: {
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderColor: Theme.colors.glassBorder,
  },
  statusText: {
    fontSize: 9,
    fontWeight: 'bold',
  },
  cardDivider: {
    height: 1,
    backgroundColor: Theme.colors.glassBorder,
    marginVertical: 12,
  },
  cardDetailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    color: Theme.colors.textDim,
    fontSize: 9,
    textTransform: 'uppercase',
    fontWeight: 'bold',
  },
  detailVal: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
    marginTop: 2,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 30,
    borderRadius: 6,
    paddingHorizontal: 10,
    gap: 6,
    borderWidth: 1,
  },
  syncBtn: {
    backgroundColor: Theme.colors.primary,
    borderColor: Theme.colors.primary,
  },
  connectBtn: {
    backgroundColor: Theme.colors.secondary,
    borderColor: Theme.colors.secondary,
  },
  disconnectBtn: {
    backgroundColor: 'rgba(239, 68, 68, 0.08)',
    borderColor: 'rgba(239, 68, 68, 0.2)',
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  }
});
