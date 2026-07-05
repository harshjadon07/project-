import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity 
} from 'react-native';
import { 
  Bell, 
  AlertTriangle, 
  Layers, 
  Settings, 
  GitBranch, 
  Check, 
  Trash2,
  ChevronRight
} from 'lucide-react-native';
import { Theme } from '../theme/theme';
import GlassCard from '../components/GlassCard';
import { MockDatabase } from '../data/mockData';

export default function NotificationScreen({ navigateTo, clearCount }) {
  const [notifications, setNotifications] = useState(MockDatabase.notifications);

  const getNotifIcon = (type) => {
    switch (type) {
      case 'risk': return AlertTriangle;
      case 'duplicate': return Layers;
      case 'approval': return Settings;
      case 'sync': return GitBranch;
      default: return Bell;
    }
  };

  const getNotifIconColor = (type) => {
    switch (type) {
      case 'risk': return Theme.colors.danger;
      case 'duplicate': return Theme.colors.warning;
      case 'approval': return Theme.colors.primary;
      case 'sync': return Theme.colors.accent;
      default: return '#FFFFFF';
    }
  };

  const handleClearAll = () => {
    setNotifications([]);
    if (clearCount) clearCount();
  };

  const handleNotificationClick = (notif) => {
    // Mark as read
    setNotifications(prev => prev.map(n => n.id === notif.id ? { ...n, unread: false } : n));
    
    // Custom routing based on notification metadata
    if (notif.type === 'risk') {
      // route to Sarah Jenkins (Lead Cloud Architect) profile
      navigateTo('EMPLOYEE_PROFILES', { empId: 'emp-1' });
    } else if (notif.type === 'duplicate') {
      // route to Document Center showing draft details
      navigateTo('DOC_CENTER', { docId: 'doc-105' });
    } else if (notif.type === 'sync') {
      navigateTo('CONNECTED_APPS');
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <View style={styles.screenHeader}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.title}>System Alerts</Text>
            <Text style={styles.subtitle}>Real-time tracking of graph syncing, security exceptions, and document deduplications.</Text>
          </View>
          {notifications.length > 0 && (
            <TouchableOpacity style={styles.clearBtn} onPress={handleClearAll}>
              <Trash2 color={Theme.colors.danger} size={16} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View style={styles.listContainer}>
        {notifications.length === 0 ? (
          <View style={styles.emptyContainer}>
            <View style={styles.checkIconBg}>
              <Check color={Theme.colors.accent} size={28} />
            </View>
            <Text style={styles.emptyText}>All systems operational</Text>
            <Text style={styles.emptySubText}>No active warnings, pending approvals, or duplication sync alerts recorded.</Text>
          </View>
        ) : (
          notifications.map((notif) => {
            const IconComp = getNotifIcon(notif.type);
            const color = getNotifIconColor(notif.type);
            
            return (
              <TouchableOpacity 
                key={notif.id}
                style={[styles.notifItem, notif.unread && styles.notifUnread]}
                onPress={() => handleNotificationClick(notif)}
              >
                <View style={[styles.iconBg, { backgroundColor: color + '15' }]}>
                  <IconComp color={color} size={18} />
                </View>
                
                <View style={styles.meta}>
                  <Text style={[styles.notifTitle, notif.unread && styles.notifTitleUnread]}>{notif.title}</Text>
                  <Text style={styles.notifMsg}>{notif.message}</Text>
                  <Text style={styles.notifTime}>{notif.time}</Text>
                </View>

                {notif.unread && <View style={styles.unreadIndicator} />}
                
                <ChevronRight color={Theme.colors.textDim} size={16} />
              </TouchableOpacity>
            );
          })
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
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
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
    flex: 1,
    marginRight: 10,
  },
  clearBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: 'rgba(239, 68, 68, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContainer: {
    gap: 10,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    borderWidth: 1.2,
    borderColor: Theme.colors.glassBorder,
    borderRadius: Theme.roundness.large,
    backgroundColor: 'rgba(255,255,255,0.01)',
  },
  checkIconBg: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(16, 185, 129, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  emptyText: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.md,
    fontWeight: 'bold',
  },
  emptySubText: {
    color: Theme.colors.textDim,
    fontSize: Theme.typography.sizes.xs,
    textAlign: 'center',
    marginTop: 6,
    paddingHorizontal: 24,
    lineHeight: 16,
  },
  notifItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: Theme.roundness.medium,
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    gap: 12,
    position: 'relative',
  },
  notifUnread: {
    backgroundColor: 'rgba(139, 92, 246, 0.04)',
    borderColor: 'rgba(139, 92, 246, 0.25)',
  },
  iconBg: {
    width: 36,
    height: 36,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  meta: {
    flex: 1,
  },
  notifTitle: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.base,
    fontWeight: '500',
  },
  notifTitleUnread: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  notifMsg: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.xs,
    marginTop: 4,
    lineHeight: 16,
  },
  notifTime: {
    color: Theme.colors.textDim,
    fontSize: 9,
    marginTop: 4,
  },
  unreadIndicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Theme.colors.primary,
    position: 'absolute',
    top: 14,
    right: 32,
  }
});
