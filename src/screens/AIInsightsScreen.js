import React from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  Dimensions 
} from 'react-native';
import Svg, { Rect, G, Text as SvgText, Line } from 'react-native-svg';
import { 
  Activity, 
  AlertTriangle, 
  FileCheck, 
  Users, 
  TrendingUp, 
  Sparkles,
  TrendingDown
} from 'lucide-react-native';
import { Theme } from '../theme/theme';
import GlassCard from '../components/GlassCard';
import { MockDatabase } from '../data/mockData';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function AIInsightsScreen() {
  const { aiInsights } = MockDatabase;

  // Custom SVG Bar Chart for Skill Distribution
  const renderSkillChart = () => {
    const chartWidth = Math.min(SCREEN_WIDTH - 60, 450);
    const chartHeight = 160;
    const barPadding = 12;
    const barHeight = 18;
    const maxVal = Math.max(...aiInsights.skillDistribution.map(s => s.count)) || 1;

    return (
      <View style={styles.chartOuter}>
        <Svg width={chartWidth} height={chartHeight}>
          {aiInsights.skillDistribution.map((item, idx) => {
            const y = idx * (barHeight + barPadding) + 10;
            const barWidth = (item.count / maxVal) * (chartWidth - 140);
            const isSPOF = item.level.includes('SPOF');
            
            return (
              <G key={idx}>
                {/* Skill Label */}
                <SvgText
                  x={10}
                  y={y + 13}
                  fill={Theme.colors.textMuted}
                  fontSize={10}
                  fontWeight="600"
                >
                  {item.skill}
                </SvgText>

                {/* Background Grid Line */}
                <Line
                  x1={110}
                  y1={y + 9}
                  x2={chartWidth - 20}
                  y2={y + 9}
                  stroke="rgba(255, 255, 255, 0.03)"
                  strokeWidth={2}
                />

                {/* Value Bar */}
                <Rect
                  x={110}
                  y={y}
                  width={Math.max(barWidth, 6)}
                  height={barHeight}
                  rx={4}
                  fill={isSPOF ? Theme.colors.danger : Theme.colors.primary}
                  opacity={0.8}
                />

                {/* Level Detail Text */}
                <SvgText
                  x={120 + barWidth}
                  y={y + 13}
                  fill={isSPOF ? Theme.colors.danger : Theme.colors.textDim}
                  fontSize={9}
                >
                  {item.count} ({item.level.split(' ')[0]})
                </SvgText>
              </G>
            );
          })}
        </Svg>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <View style={styles.screenHeader}>
        <Text style={styles.title}>AI Strategic Insights</Text>
        <Text style={styles.subtitle}>Automated organization audits, documentation coverages, and operational risk models.</Text>
      </View>

      {/* SVG Skills Distribution Chart */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Capability & Skill Distribution</Text>
        <GlassCard padding={Theme.spacing.md}>
          {renderSkillChart()}
          <View style={styles.chartFootnote}>
            <View style={styles.footnoteItem}>
              <View style={[styles.dot, { backgroundColor: Theme.colors.primary }]} />
              <Text style={styles.footnoteText}>Standard Coverage</Text>
            </View>
            <View style={styles.footnoteItem}>
              <View style={[styles.dot, { backgroundColor: Theme.colors.danger }]} />
              <Text style={styles.footnoteText}>Single Point of Failure (SPOF)</Text>
            </View>
          </View>
        </GlassCard>
      </View>

      {/* Workload Balancer Alerts */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Workload & Attrition Exposure</Text>
        {aiInsights.overloadedEmployees.map((emp, idx) => (
          <GlassCard key={idx} style={styles.insightCard} active={emp.spofAlert} padding={Theme.spacing.md}>
            <View style={styles.cardHeader}>
              <Users color={emp.spofAlert ? Theme.colors.danger : Theme.colors.warning} size={18} />
              <Text style={styles.cardHeaderTitle}>{emp.employeeName} — Overloaded Core Owner</Text>
              <View style={[
                styles.alertBadge, 
                { backgroundColor: emp.riskIndex === 'Critical' ? 'rgba(239,68,68,0.1)' : 'rgba(245,158,11,0.1)' }
              ]}>
                <Text style={[
                  styles.alertBadgeText, 
                  { color: emp.riskIndex === 'Critical' ? Theme.colors.danger : Theme.colors.warning }
                ]}>
                  {emp.riskIndex} Risk
                </Text>
              </View>
            </View>
            <Text style={styles.cardDesc}>
              Responsible for {emp.openTasks} active key tasks across {emp.connectedProjects} critical enterprise projects. Immediate training transfer recommended.
            </Text>
          </GlassCard>
        ))}
      </View>

      {/* Knowledge Gaps */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Detected Knowledge Gaps</Text>
        <GlassCard padding={Theme.spacing.md}>
          {aiInsights.knowledgeGaps.map((gap) => (
            <View key={gap.id} style={styles.gapItem}>
              <AlertTriangle color={gap.severity === 'danger' ? Theme.colors.danger : Theme.colors.warning} size={16} style={{ marginTop: 2 }} />
              <View style={{ flex: 1 }}>
                <Text style={styles.gapTitle}>{gap.title}</Text>
                <Text style={styles.gapDesc}>{gap.description}</Text>
              </View>
            </View>
          ))}
        </GlassCard>
      </View>

      {/* Duplicate Index reports */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Redundant Index Reports</Text>
        {aiInsights.duplicates.map((dup) => (
          <GlassCard key={dup.id} style={styles.insightCard} padding={Theme.spacing.md}>
            <View style={styles.cardHeader}>
              <FileCheck color={Theme.colors.warning} size={18} />
              <Text style={styles.cardHeaderTitle}>Document Duplication Index Alert</Text>
            </View>
            <Text style={styles.cardDesc}>
              File <Text style={{ color: '#FFFFFF', fontWeight: 'bold' }}>{dup.docName}</Text> matches {dup.matchPercentage}% of semantic nodes in original file. Consolidate to index cleanly.
            </Text>
          </GlassCard>
        ))}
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
  chartOuter: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },
  chartFootnote: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    borderTopWidth: 1,
    borderColor: Theme.colors.glassBorder,
    paddingTop: 10,
    marginTop: 10,
  },
  footnoteItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  footnoteText: {
    color: Theme.colors.textDim,
    fontSize: 9,
  },
  insightCard: {
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  cardHeaderTitle: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.sm,
    fontWeight: 'bold',
    flex: 1,
  },
  alertBadge: {
    borderWidth: 1,
    borderRadius: 4,
    paddingVertical: 1,
    paddingHorizontal: 6,
  },
  alertBadgeText: {
    fontSize: 8,
    fontWeight: 'bold',
  },
  cardDesc: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.sm,
    lineHeight: 18,
  },
  gapItem: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.glassBorder,
  },
  gapTitle: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.sm,
    fontWeight: 'bold',
  },
  gapDesc: {
    color: Theme.colors.textMuted,
    fontSize: 12,
    marginTop: 4,
    lineHeight: 16,
  }
});
