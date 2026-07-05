import React, { useState, useEffect, useRef } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  ActivityIndicator 
} from 'react-native';
import { 
  Mic, 
  Video, 
  Calendar, 
  Clock, 
  Plus, 
  ArrowRight, 
  CheckSquare, 
  AlertCircle, 
  Sparkles,
  Link2,
  ChevronRight
} from 'lucide-react-native';
import { Theme } from '../theme/theme';
import GlassCard from '../components/GlassCard';
import WaveformVisualizer from '../components/WaveformVisualizer';
import { MockDatabase } from '../data/mockData';

export default function MeetingIntelScreen({ navigateTo }) {
  const [meetings, setMeetings] = useState(MockDatabase.meetings);
  const [selectedMeetId, setSelectedMeetId] = useState(null);

  // Recorder states
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [isSynthesizing, setIsSynthesizing] = useState(false);

  const timerRef = useRef(null);

  // Simulated transcription lines
  const transcriptScript = [
    "Elena: Let's discuss the Stripe webhook failures in the ledger microservice.",
    "Alex: Yes, I noticed latency spiked up to 8 seconds during payouts yesterday.",
    "Sarah: That's a scaling issue on EKS database connection pools. We should scale EKS replica limits.",
    "Elena: Understood. Alex, can you optimize PG database indices, and Sarah, please update the EKS failover parameters?"
  ];

  // Start Meeting Recording Simulator
  const startRecording = () => {
    setIsRecording(true);
    setRecordingSeconds(0);
    setLiveTranscript('Initializing audio recorder stream...');
    
    let tickCount = 0;
    timerRef.current = setInterval(() => {
      setRecordingSeconds(prev => prev + 1);
      
      // Inject speech lines gradually
      if (tickCount < transcriptScript.length) {
        setLiveTranscript(prev => prev + "\n" + transcriptScript[tickCount]);
        tickCount++;
      }
    }, 1500);

    // Auto terminate and process after 8 seconds
    setTimeout(() => {
      stopRecordingAndProcess();
    }, 8000);
  };

  const stopRecordingAndProcess = () => {
    clearInterval(timerRef.current);
    setIsRecording(false);
    setIsSynthesizing(true);

    // AI synthesis latency
    setTimeout(() => {
      const newMeeting = {
        id: `meet-${Date.now()}`,
        title: "Stripe Webhook & Database Ingress Sync",
        date: new Date().toISOString().split('T')[0],
        duration: "10 secs (Demo)",
        summary: "Focus on diagnosing webhooks response delays. Agreed to tune relational indexes in PostgreSQL ledger container and increase AWS EKS failover capacity ratios.",
        decisions: [
          "Tune Postgres database indices for payment webhooks.",
          "Increase staging EKS horizontal scaling ratios."
        ],
        actionItems: [
          { description: "Tune pg pool connections and webhook callback parameters", assigneeName: "Alex Rivera", dueDate: "2026-07-14", status: "Pending" },
          { description: "Update AWS scaling configs to limit ingress latency spikes", assigneeName: "Sarah Jenkins", dueDate: "2026-07-16", status: "Pending" }
        ],
        linkedProjectId: "proj-2",
        linkedProjectName: "Project Ledger",
        transcript: [
          { time: "00:01", speaker: "Elena Rostova", text: "Let's discuss the Stripe webhook failures in the ledger microservice." },
          { time: "00:03", speaker: "Alex Rivera", text: "Yes, I noticed latency spiked up to 8 seconds during payouts yesterday." },
          { time: "00:05", speaker: "Sarah Jenkins", text: "That's a scaling issue on EKS database connection pools. We should scale EKS replica limits." }
        ]
      };

      setMeetings(prev => [newMeeting, ...prev]);
      setSelectedMeetId(newMeeting.id);
      setIsSynthesizing(false);
    }, 2000);
  };

  const selectedMeet = meetings.find(m => m.id === selectedMeetId);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <View style={styles.screenHeader}>
        <Text style={styles.title}>Meeting Intelligence</Text>
        <Text style={styles.subtitle}>Record meeting audio. AI extracts transcripts, action items, and project blockers.</Text>
      </View>

      {/* Main Trigger for Recorder */}
      <View style={styles.operationBar}>
        <TouchableOpacity style={styles.recordStartBtn} onPress={startRecording} disabled={isRecording || isSynthesizing}>
          <Mic color="#FFFFFF" size={18} />
          <Text style={styles.recordStartText}>Record Live Session</Text>
        </TouchableOpacity>
      </View>

      {/* Synthesis state */}
      {isSynthesizing && (
        <GlassCard style={styles.synthesizingCard} active={true}>
          <ActivityIndicator size="small" color={Theme.colors.primary} />
          <Text style={styles.synthText}>AI is compiling audio nodes, assigning tasks, and syncing with graph...</Text>
        </GlassCard>
      )}

      {/* Split details view */}
      <View style={styles.splitLayout}>
        {/* Left: Meeting list */}
        <View style={styles.listSection}>
          <Text style={styles.sectionTitle}>Archived Conversations</Text>
          {meetings.map((meet) => {
            const isSelected = selectedMeetId === meet.id;
            return (
              <TouchableOpacity 
                key={meet.id} 
                style={[styles.meetItem, isSelected && styles.meetItemActive]}
                onPress={() => setSelectedMeetId(meet.id)}
              >
                <Calendar color={Theme.colors.textDim} size={16} />
                <View style={styles.meetMeta}>
                  <Text style={styles.meetTitle} numberOfLines={1}>{meet.title}</Text>
                  <Text style={styles.meetDetailsText}>{meet.date} • {meet.duration}</Text>
                </View>
                <ChevronRight color={Theme.colors.textDim} size={16} />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Right: Detailed Summary */}
        {selectedMeet && (
          <GlassCard style={styles.detailsCard} active={true}>
            <Text style={styles.detailsTitle}>{selectedMeet.title}</Text>
            <View style={styles.detailsTimeRow}>
              <Calendar color={Theme.colors.textDim} size={12} />
              <Text style={styles.timeLabel}>{selectedMeet.date}</Text>
              <Clock color={Theme.colors.textDim} size={12} style={{ marginLeft: 10 }} />
              <Text style={styles.timeLabel}>{selectedMeet.duration}</Text>
            </View>

            {/* Linked Projects */}
            {selectedMeet.linkedProjectId && (
              <TouchableOpacity 
                style={styles.projectLink} 
                onPress={() => navigateTo('PROJECT_DASHBOARD', { projId: selectedMeet.linkedProjectId })}
              >
                <Link2 color={Theme.colors.secondary} size={12} />
                <Text style={styles.projectLinkText}>Linked Project: {selectedMeet.linkedProjectName}</Text>
              </TouchableOpacity>
            )}

            {/* AI Summary */}
            <View style={styles.detailSec}>
              <Text style={styles.secHeading}>AI Briefing</Text>
              <Text style={styles.summaryText}>{selectedMeet.summary}</Text>
            </View>

            {/* Decisions */}
            <View style={styles.detailSec}>
              <Text style={styles.secHeading}>Decisions Detected</Text>
              {selectedMeet.decisions.map((dec, idx) => (
                <View key={idx} style={styles.bulletRow}>
                  <Sparkles color={Theme.colors.primary} size={12} />
                  <Text style={styles.bulletText}>{dec}</Text>
                </View>
              ))}
            </View>

            {/* Actions Assigned */}
            <View style={styles.detailSec}>
              <Text style={styles.secHeading}>Action Items</Text>
              {selectedMeet.actionItems.map((item, idx) => (
                <View key={idx} style={styles.actionItemCard}>
                  <CheckSquare color={Theme.colors.accent} size={14} style={{ marginTop: 2 }} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.actionDesc}>{item.description}</Text>
                    <Text style={styles.actionAssignee}>Assignee: <Text style={{ color: '#FFFFFF', fontWeight: '500' }}>{item.assigneeName}</Text> • Due: {item.dueDate}</Text>
                  </View>
                  <View style={styles.actionStatus}>
                    <Text style={styles.statusText}>{item.status}</Text>
                  </View>
                </View>
              ))}
            </View>

            {/* Transcript */}
            <View style={styles.detailSec}>
              <Text style={styles.secHeading}>Transcript Segments</Text>
              {selectedMeet.transcript.map((seg, idx) => (
                <View key={idx} style={styles.transcriptLine}>
                  <Text style={styles.transcriptSpeaker}>{seg.speaker} <Text style={styles.transcriptTime}>({seg.time})</Text></Text>
                  <Text style={styles.transcriptText}>{seg.text}</Text>
                </View>
              ))}
            </View>
          </GlassCard>
        )}
      </View>

      {/* Recording Overlay Modal */}
      {isRecording && (
        <View style={styles.overlay}>
          <GlassCard style={styles.recorderCard} active={true}>
            <Text style={styles.recorderTitle}>Recording Organization Meeting</Text>
            
            <View style={styles.timerContainer}>
              <View style={styles.redDot} />
              <Text style={styles.timerText}>
                00:{recordingSeconds < 10 ? `0${recordingSeconds}` : recordingSeconds}
              </Text>
            </View>

            <WaveformVisualizer isAnimating={true} color={Theme.colors.danger} />

            <ScrollView style={styles.liveTranscriptBox} contentContainerStyle={styles.liveTranscriptContent}>
              <Text style={styles.liveTranscriptHeader}>LIVE TRANSCRIBING...</Text>
              <Text style={styles.liveTranscriptText}>{liveTranscript}</Text>
            </ScrollView>

            <TouchableOpacity style={styles.stopBtn} onPress={stopRecordingAndProcess}>
              <Text style={styles.stopBtnText}>Complete and Compile</Text>
            </TouchableOpacity>
          </GlassCard>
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
  operationBar: {
    marginBottom: 16,
  },
  recordStartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Theme.colors.primary,
    borderRadius: Theme.roundness.medium,
    height: 48,
    shadowColor: Theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
  },
  recordStartText: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.base,
    fontWeight: 'bold',
  },
  synthesizingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  synthText: {
    color: Theme.colors.textMuted,
    fontSize: 12,
    flex: 1,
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
  meetItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: Theme.roundness.medium,
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    gap: 12,
  },
  meetItemActive: {
    backgroundColor: 'rgba(16, 185, 129, 0.08)',
    borderColor: Theme.colors.accent,
  },
  meetMeta: {
    flex: 1,
  },
  meetTitle: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.base,
    fontWeight: '600',
  },
  meetDetailsText: {
    color: Theme.colors.textDim,
    fontSize: Theme.typography.sizes.xs,
    marginTop: 2,
  },
  detailsCard: {
    marginTop: 8,
  },
  detailsTitle: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.md,
    fontWeight: 'bold',
  },
  detailsTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 12,
  },
  timeLabel: {
    color: Theme.colors.textDim,
    fontSize: 11,
    marginLeft: 4,
  },
  projectLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.25)',
    borderRadius: 6,
    paddingVertical: 5,
    paddingHorizontal: 8,
    alignSelf: 'flex-start',
    marginBottom: 16,
  },
  projectLinkText: {
    color: Theme.colors.secondary,
    fontSize: 10,
    fontWeight: 'bold',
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
  summaryText: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.sm,
    lineHeight: 18,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  bulletText: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.sm,
  },
  actionItemCard: {
    flexDirection: 'row',
    gap: 10,
    backgroundColor: 'rgba(255,255,255,0.01)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    borderRadius: 8,
    padding: 8,
    marginBottom: 6,
  },
  actionDesc: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
  },
  actionAssignee: {
    color: Theme.colors.textDim,
    fontSize: 10,
    marginTop: 4,
  },
  actionStatus: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    borderWidth: 1,
    borderColor: Theme.colors.accent,
    paddingVertical: 2,
    paddingHorizontal: 6,
    borderRadius: 4,
    height: 18,
    justifyContent: 'center',
  },
  statusText: {
    color: Theme.colors.accent,
    fontSize: 8,
    fontWeight: 'bold',
  },
  transcriptLine: {
    marginBottom: 10,
  },
  transcriptSpeaker: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  transcriptTime: {
    color: Theme.colors.textDim,
    fontSize: 9,
    fontWeight: 'normal',
  },
  transcriptText: {
    color: Theme.colors.textMuted,
    fontSize: 12,
    marginTop: 2,
    lineHeight: 16,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(7, 7, 14, 0.95)',
    zIndex: 999,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  recorderCard: {
    width: '100%',
    maxWidth: 340,
    alignItems: 'center',
    paddingVertical: 24,
  },
  recorderTitle: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.md,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 20,
  },
  redDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Theme.colors.danger,
  },
  timerText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  liveTranscriptBox: {
    width: '100%',
    height: 120,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    borderRadius: 8,
    marginTop: 20,
    marginBottom: 16,
    padding: 10,
  },
  liveTranscriptContent: {
    flexGrow: 1,
  },
  liveTranscriptHeader: {
    color: Theme.colors.textDim,
    fontSize: 8,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginBottom: 6,
  },
  liveTranscriptText: {
    color: Theme.colors.textMuted,
    fontSize: 11,
    lineHeight: 16,
  },
  stopBtn: {
    backgroundColor: Theme.colors.danger,
    borderRadius: Theme.roundness.medium,
    paddingVertical: 10,
    paddingHorizontal: 20,
    shadowColor: Theme.colors.danger,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
  },
  stopBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  }
});
