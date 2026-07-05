import React, { useState, useRef, useEffect, createContext, useContext } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TouchableOpacity, 
  Animated, 
  Dimensions, 
  SafeAreaView, 
  ScrollView,
  Image
} from 'react-native';
import { 
  Home, 
  MessageSquare, 
  Network, 
  FileText, 
  Activity, 
  Menu, 
  Bell, 
  User, 
  Briefcase, 
  Users, 
  Mic, 
  Settings, 
  Sliders, 
  LogOut,
  X
} from 'lucide-react-native';
import { Theme } from '../theme/theme';
import { MockDatabase } from '../data/mockData';

// Import Screens (we will create these next)
import SplashAndAuth from '../screens/SplashAndAuth';
import DashboardScreen from '../screens/DashboardScreen';
import AIChatScreen from '../screens/AIChatScreen';
import InteractiveGraph from '../components/InteractiveGraph'; // embedded inside graph screen
import DocumentCenterScreen from '../screens/DocumentCenterScreen';
import MeetingIntelScreen from '../screens/MeetingIntelScreen';
import EmployeeProfileScreen from '../screens/EmployeeProfileScreen';
import ProjectDashboardScreen from '../screens/ProjectDashboardScreen';
import ConnectedAppsScreen from '../screens/ConnectedAppsScreen';
import AIInsightsScreen from '../screens/AIInsightsScreen';
import AdminPanelScreen from '../screens/AdminPanelScreen';
import NotificationScreen from '../screens/NotificationScreen';
import ProfileScreen from '../screens/ProfileScreen';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Create Navigation Context
const NavigationContext = createContext(null);

export const useAppNavigation = () => useContext(NavigationContext);

export default function AppNavigation() {
  const [currentRoute, setCurrentRoute] = useState('SPLASH');
  const [routeParams, setRouteParams] = useState({});
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [unreadNotificationsCount, setUnreadNotificationsCount] = useState(2);

  const slideAnim = useRef(new Animated.Value(0)).current;
  const drawerAnim = useRef(new Animated.Value(-280)).current;

  // Custom Navigation transition
  const navigateTo = (route, params = {}) => {
    setRouteParams(params);
    
    // Slide out
    Animated.timing(slideAnim, {
      toValue: 1,
      duration: 150,
      useNativeDriver: true
    }).start(() => {
      setCurrentRoute(route);
      setIsDrawerOpen(false);
      
      // Slide in
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true
      }).start();
    });
  };

  // Toggle Drawer Animation
  useEffect(() => {
    Animated.timing(drawerAnim, {
      toValue: isDrawerOpen ? 0 : -280,
      duration: 250,
      useNativeDriver: true
    }).start();
  }, [isDrawerOpen]);

  // Interpolated values for transition
  const translateX = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 30]
  });

  const opacity = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0]
  });

  const renderActiveScreen = () => {
    switch (currentRoute) {
      case 'SPLASH':
      case 'LOGIN':
      case 'SIGNUP':
      case 'FORGOT_PASSWORD':
        return <SplashAndAuth currentScreen={currentRoute} navigateTo={navigateTo} />;
      case 'DASHBOARD':
        return <DashboardScreen navigateTo={navigateTo} />;
      case 'CHAT':
        return <AIChatScreen navigateTo={navigateTo} initialQuery={routeParams.query} />;
      case 'GRAPH':
        // Custom wrapper for graph screen with layout
        return <GraphScreenWrapper navigateTo={navigateTo} initialNodeId={routeParams.nodeId} />;
      case 'DOC_CENTER':
        return <DocumentCenterScreen navigateTo={navigateTo} initialDocId={routeParams.docId} />;
      case 'MEETING_INTEL':
        return <MeetingIntelScreen navigateTo={navigateTo} />;
      case 'EMPLOYEE_PROFILES':
        return <EmployeeProfileScreen navigateTo={navigateTo} initialEmpId={routeParams.empId} />;
      case 'PROJECT_DASHBOARD':
        return <ProjectDashboardScreen navigateTo={navigateTo} initialProjId={routeParams.projId} />;
      case 'CONNECTED_APPS':
        return <ConnectedAppsScreen navigateTo={navigateTo} />;
      case 'AI_INSIGHTS':
        return <AIInsightsScreen navigateTo={navigateTo} />;
      case 'ADMIN_PANEL':
        return <AdminPanelScreen navigateTo={navigateTo} />;
      case 'NOTIFICATIONS':
        return <NotificationScreen navigateTo={navigateTo} clearCount={() => setUnreadNotificationsCount(0)} />;
      case 'PROFILE':
        return <ProfileScreen navigateTo={navigateTo} />;
      default:
        return <DashboardScreen navigateTo={navigateTo} />;
    }
  };

  const showAppShell = !['SPLASH', 'LOGIN', 'SIGNUP', 'FORGOT_PASSWORD'].includes(currentRoute);

  const sidebarItems = [
    { label: 'Dashboard', icon: Home, route: 'DASHBOARD' },
    { label: 'AI Chat', icon: MessageSquare, route: 'CHAT' },
    { label: 'Knowledge Graph', icon: Network, route: 'GRAPH' },
    { label: 'Document Center', icon: FileText, route: 'DOC_CENTER' },
    { label: 'Meeting Intel', icon: Mic, route: 'MEETING_INTEL' },
    { label: 'Employee Profiles', icon: Users, route: 'EMPLOYEE_PROFILES' },
    { label: 'Project Dashboard', icon: Briefcase, route: 'PROJECT_DASHBOARD' },
    { label: 'Connected Apps', icon: Sliders, route: 'CONNECTED_APPS' },
    { label: 'AI Insights', icon: Activity, route: 'AI_INSIGHTS' },
    { label: 'Admin Panel', icon: Settings, route: 'ADMIN_PANEL' }
  ];

  return (
    <NavigationContext.Provider value={{ currentRoute, navigateTo, routeParams }}>
      <View style={styles.container}>
        {showAppShell && (
          <SafeAreaView style={styles.header}>
            <View style={styles.headerContent}>
              <TouchableOpacity style={styles.menuBtn} onPress={() => setIsDrawerOpen(true)}>
                <Menu color="#FFFFFF" size={22} />
              </TouchableOpacity>
              
              <Text style={styles.headerTitle}>KnowledgeGraph <Text style={styles.headerSub}>AI</Text></Text>

              <View style={styles.headerRight}>
                <TouchableOpacity style={styles.iconBtn} onPress={() => navigateTo('NOTIFICATIONS')}>
                  <Bell color="#FFFFFF" size={20} />
                  {unreadNotificationsCount > 0 && (
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{unreadNotificationsCount}</Text>
                    </View>
                  )}
                </TouchableOpacity>

                <TouchableOpacity style={styles.profileBtn} onPress={() => navigateTo('PROFILE')}>
                  <Image 
                    source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' }} 
                    style={styles.avatar} 
                  />
                </TouchableOpacity>
              </View>
            </View>
          </SafeAreaView>
        )}

        <Animated.View style={[styles.screenContainer, { transform: [{ translateX }], opacity }]}>
          {renderActiveScreen()}
        </Animated.View>

        {showAppShell && (
          <View style={styles.bottomTabBar}>
            {sidebarItems.slice(0, 5).map((item, idx) => {
              const isActive = currentRoute === item.route;
              const IconComp = item.icon;
              return (
                <TouchableOpacity 
                  key={idx} 
                  style={styles.tabItem} 
                  onPress={() => navigateTo(item.route)}
                >
                  <IconComp 
                    color={isActive ? Theme.colors.primary : Theme.colors.textDim} 
                    size={22} 
                  />
                  <Text style={[styles.tabLabel, { color: isActive ? '#FFFFFF' : Theme.colors.textDim }]}>
                    {item.label.split(' ')[0]}
                  </Text>
                  {isActive && <View style={styles.tabActiveIndicator} />}
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {/* Backdrop for Drawer */}
        {isDrawerOpen && (
          <TouchableOpacity 
            style={styles.backdrop} 
            activeOpacity={1} 
            onPress={() => setIsDrawerOpen(false)} 
          />
        )}

        {/* Sidebar Drawer */}
        <Animated.View style={[styles.drawer, { transform: [{ translateX: drawerAnim }] }]}>
          <SafeAreaView style={{ flex: 1 }}>
            <View style={styles.drawerHeader}>
              <Text style={styles.drawerTitle}>KnowledgeGraph <Text style={styles.headerSub}>AI</Text></Text>
              <TouchableOpacity style={styles.closeBtn} onPress={() => setIsDrawerOpen(false)}>
                <X color={Theme.colors.textMuted} size={20} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.drawerItems}>
              {sidebarItems.map((item, idx) => {
                const isActive = currentRoute === item.route;
                const IconComp = item.icon;
                return (
                  <TouchableOpacity 
                    key={idx} 
                    style={[styles.drawerItem, isActive && styles.drawerItemActive]} 
                    onPress={() => navigateTo(item.route)}
                  >
                    <IconComp color={isActive ? '#FFFFFF' : Theme.colors.textMuted} size={20} />
                    <Text style={[styles.drawerItemLabel, isActive && styles.drawerItemLabelActive]}>
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}

              <View style={styles.divider} />

              <TouchableOpacity style={styles.drawerItem} onPress={() => navigateTo('PROFILE')}>
                <User color={Theme.colors.textMuted} size={20} />
                <Text style={styles.drawerItemLabel}>Settings & Profile</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.drawerItem} onPress={() => navigateTo('LOGIN')}>
                <LogOut color={Theme.colors.danger} size={20} />
                <Text style={[styles.drawerItemLabel, { color: Theme.colors.danger }]}>Logout</Text>
              </TouchableOpacity>
            </ScrollView>
          </SafeAreaView>
        </Animated.View>
      </View>
    </NavigationContext.Provider>
  );
}

// Inline Graph Screen Wrapper to feed Mock Database into our custom SVG graph
function GraphScreenWrapper({ navigateTo, initialNodeId }) {
  const [selectedNodeId, setSelectedNodeId] = useState(initialNodeId || null);
  const [search, setSearch] = useState('');
  
  // MockDatabase is imported at the top level
  
  const handleSelectNode = (nodeId) => {
    setSelectedNodeId(nodeId);
  };

  const selectedNode = MockDatabase.graphData.nodes.find(n => n.id === selectedNodeId);

  // Quick navigation helpers based on node type
  const handleInspectNode = () => {
    if (!selectedNode) return;
    if (selectedNode.type === 'employee') {
      navigateTo('EMPLOYEE_PROFILES', { empId: selectedNode.id });
    } else if (selectedNode.type === 'project') {
      navigateTo('PROJECT_DASHBOARD', { projId: selectedNode.id });
    } else if (selectedNode.type === 'document') {
      navigateTo('DOC_CENTER', { docId: selectedNode.id });
    }
  };

  const filteredGraphData = {
    nodes: MockDatabase.graphData.nodes.filter(node => 
      node.label.toLowerCase().includes(search.toLowerCase())
    ),
    links: MockDatabase.graphData.links
  };

  return (
    <ScrollView style={styles.subScreen} contentContainerStyle={{ paddingBottom: 100 }}>
      <View style={styles.screenHeader}>
        <Text style={styles.title}>Knowledge Graph</Text>
        <Text style={styles.subtitle}>Explore real-time visual connections across teams and documents.</Text>
      </View>

      <View style={styles.graphContainer}>
        <InteractiveGraph 
          data={filteredGraphData} 
          onSelectNode={handleSelectNode} 
          selectedNodeId={selectedNodeId} 
        />
      </View>

      {selectedNode ? (
        <GlassCard style={styles.inspectCard} active={true}>
          <View style={styles.inspectRow}>
            <View>
              <Text style={styles.inspectType}>{selectedNode.type.toUpperCase()}</Text>
              <Text style={styles.inspectTitle}>{selectedNode.label}</Text>
            </View>
            <TouchableOpacity style={styles.inspectActionBtn} onPress={handleInspectNode}>
              <Text style={styles.inspectActionText}>Inspect Profile</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.inspectDesc}>{selectedNode.details}</Text>
        </GlassCard>
      ) : (
        <View style={styles.noSelect}>
          <Text style={styles.noSelectText}>Tap any node in the graph to view relationships and details.</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07070E',
  },
  header: {
    backgroundColor: 'rgba(11, 11, 22, 0.95)',
    borderBottomWidth: 1,
    borderColor: Theme.colors.glassBorder,
    zIndex: 20,
  },
  headerContent: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  menuBtn: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  headerSub: {
    color: Theme.colors.primary,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBtn: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: Theme.colors.danger,
    borderRadius: 8,
    width: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: 'bold',
  },
  profileBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorderActive,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  screenContainer: {
    flex: 1,
  },
  bottomTabBar: {
    height: 64,
    backgroundColor: 'rgba(15, 15, 30, 0.92)',
    borderTopWidth: 1,
    borderColor: Theme.colors.glassBorder,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: 8,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    height: '100%',
    position: 'relative',
  },
  tabLabel: {
    fontSize: 9,
    marginTop: 4,
    fontWeight: '500',
  },
  tabActiveIndicator: {
    position: 'absolute',
    bottom: -8,
    width: 20,
    height: 3,
    backgroundColor: Theme.colors.primary,
    borderRadius: 1.5,
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    zIndex: 99,
  },
  drawer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: 280,
    backgroundColor: '#0F0F1E',
    borderRightWidth: 1,
    borderColor: Theme.colors.glassBorder,
    zIndex: 100,
    paddingHorizontal: 16,
  },
  drawerHeader: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderColor: Theme.colors.glassBorder,
    marginBottom: 16,
  },
  drawerTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  closeBtn: {
    padding: 4,
  },
  drawerItems: {
    flex: 1,
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: Theme.roundness.medium,
    marginBottom: 6,
  },
  drawerItemActive: {
    backgroundColor: 'rgba(139, 92, 246, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.25)',
  },
  drawerItemLabel: {
    color: Theme.colors.textMuted,
    fontSize: 14,
    fontWeight: '500',
  },
  drawerItemLabelActive: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: Theme.colors.glassBorder,
    marginVertical: 12,
  },
  subScreen: {
    flex: 1,
    backgroundColor: '#07070E',
    padding: 16,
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
  graphContainer: {
    height: 480,
    marginBottom: 16,
  },
  inspectCard: {
    marginBottom: 16,
  },
  inspectRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  inspectType: {
    fontSize: 9,
    color: Theme.colors.primary,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  inspectTitle: {
    fontSize: Theme.typography.sizes.md,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginTop: 4,
  },
  inspectActionBtn: {
    backgroundColor: 'rgba(255,255,255,0.06)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
  },
  inspectActionText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
  inspectDesc: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.sm,
    marginTop: 10,
    lineHeight: 18,
  },
  noSelect: {
    padding: 16,
    borderRadius: Theme.roundness.medium,
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.01)',
  },
  noSelectText: {
    color: Theme.colors.textDim,
    fontSize: 12,
    textAlign: 'center',
  }
});
