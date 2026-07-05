import React, { useState, useEffect, useRef } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  KeyboardAvoidingView, 
  Platform, 
  Image,
  ActivityIndicator
} from 'react-native';
import { 
  Send, 
  Mic, 
  Volume2, 
  FileText, 
  User, 
  CornerDownRight, 
  Award, 
  Compass, 
  Sparkles,
  ChevronRight
} from 'lucide-react-native';
import { Theme } from '../theme/theme';
import GlassCard from '../components/GlassCard';
import WaveformVisualizer from '../components/WaveformVisualizer';
import { MockDatabase } from '../data/mockData';

export default function AIChatScreen({ navigateTo, initialQuery }) {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'ai',
      text: "Hello! I am your Living Company Brain AI assistant. I index and synchronize knowledge across Slack, Teams, GitHub, Jira, Confluence, and internal documents. Ask me anything about engineering architecture, deployment pipelines, team allocations, or decisions.",
      timestamp: 'Just now'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [isVoiceInputActive, setIsVoiceInputActive] = useState(false);
  const [isVoiceOutputActive, setIsVoiceOutputActive] = useState(false);
  const [voiceText, setVoiceText] = useState('Listening to environment...');

  const scrollViewRef = useRef();

  // Run search query immediately if passed as route params
  useEffect(() => {
    if (initialQuery) {
      handleSendQuery(initialQuery);
    }
  }, [initialQuery]);

  const triggerMockAIResponse = (query) => {
    setIsThinking(true);
    
    // Simulate AI synthesis lag
    setTimeout(() => {
      let aiResponse = {};
      const normalizedQuery = query.toLowerCase();

      if (normalizedQuery.includes('deployment') || normalizedQuery.includes('pipeline') || normalizedQuery.includes('kubernetes') || normalizedQuery.includes('eks')) {
        aiResponse = {
          text: "Our deployment pipeline builds via GitHub Actions and deploys directly to AWS EKS (Elastic Kubernetes Service) clusters located in us-east-1 and eu-west-1. The active disaster recovery setups, cert-manager configs, and DNS latency routers are configured inside a Terraform schema.",
          confidence: 96,
          citations: ["Confluence: Infrastructure Guide v2.pdf", "GitHub: atlas-core-backend/.github/workflows/deploy.yml"],
          docs: ["doc-101"],
          employees: ["emp-1", "emp-4"],
          followUps: ["How do we recover from a primary region AWS outage?", "Review EKS cluster scaling limitations."]
        };
      } else if (normalizedQuery.includes('atlas') || normalizedQuery.includes('project atlas')) {
        aiResponse = {
          text: "Project Atlas is our organization's high-priority initiative to compile cross-department intelligence into a unified graph powered by Neo4j AuraDB. Key deliverables for Q3 include establishing automated syncing hooks with Confluence and Google Drive APIs.",
          confidence: 91,
          citations: ["Slides: Project Atlas Q3 Roadmap.pptx", "Meeting Transcript: Atlas Architecture Kickoff"],
          docs: ["doc-103", "doc-101"],
          employees: ["emp-3", "emp-6", "emp-1"],
          followUps: ["Who is the product lead for Project Atlas?", "What graph database model are we implementing?"]
        };
      } else if (normalizedQuery.includes('payment') || normalizedQuery.includes('authenticate') || normalizedQuery.includes('stripe') || normalizedQuery.includes('ledger')) {
        aiResponse = {
          text: "Merchant payment webhooks and settlement APIs are handled within Project Ledger. The endpoints verify signed OAuth2/JWT signatures. Key rotations are currently moving from SSM parameter store into HashiCorp Vault.",
          confidence: 88,
          citations: ["Jira: LEDGER-312 Webhook Key Rotation", "Word Doc: Payment Gateway Specs.docx"],
          docs: ["doc-102"],
          employees: ["emp-2", "emp-5"],
          followUps: ["What was decided during Wednesday's meeting on payments?", "List open vulnerabilities in Project Ledger."]
        };
      } else {
        aiResponse = {
          text: `Based on a cross-analysis of Slack history, Confluence wikis, and active repositories, I found details on "${query}". The records link multiple active projects and employees.`,
          confidence: 75,
          citations: ["Slack: #engineering-sync logs"],
          docs: ["doc-101"],
          employees: ["emp-5"],
          followUps: ["Search Confluence wikis for similar topics.", "Who is the primary contact for this feature?"]
        };
      }

      setMessages(prev => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: aiResponse.text,
          confidence: aiResponse.confidence,
          citations: aiResponse.citations,
          docs: aiResponse.docs,
          employees: aiResponse.employees,
          followUps: aiResponse.followUps,
          timestamp: 'Just now'
        }
      ]);
      setIsThinking(false);
      
      // Auto-scroll
      setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 100);
    }, 1500);
  };

  const handleSendQuery = (textToSend) => {
    if (!textToSend.trim()) return;

    setMessages(prev => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: 'user',
        text: textToSend,
        timestamp: 'Just now'
      }
    ]);
    
    setInputText('');
    setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 100);
    triggerMockAIResponse(textToSend);
  };

  // Voice handler simulators
  const startVoiceInput = () => {
    setIsVoiceInputActive(true);
    setVoiceText('Listening to vocal inputs...');
    setTimeout(() => {
      setVoiceText('"How does our deployment pipeline work?"');
    }, 1800);
    setTimeout(() => {
      setIsVoiceInputActive(false);
      handleSendQuery('How does our deployment pipeline work?');
    }, 3200);
  };

  const startVoiceOutput = (text) => {
    setIsVoiceOutputActive(true);
    // Simulate vocal narration length
    setTimeout(() => {
      setIsVoiceOutputActive(false);
    }, 4500);
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <View style={styles.chatHeader}>
        <Sparkles color={Theme.colors.primary} size={18} />
        <Text style={styles.chatTitle}>Enterprise AI Copilot</Text>
        <View style={styles.onlineDot} />
        <Text style={styles.onlineLabel}>Knowledge Index: Sync Active</Text>
      </View>

      <ScrollView 
        ref={scrollViewRef} 
        style={styles.messageScroll}
        contentContainerStyle={styles.scrollContent}
        onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
      >
        {messages.map((msg) => (
          <View 
            key={msg.id} 
            style={[
              styles.messageWrapper, 
              msg.sender === 'user' ? styles.userAlign : styles.aiAlign
            ]}
          >
            {msg.sender === 'ai' && (
              <View style={styles.aiAvatar}>
                <Sparkles color="#FFFFFF" size={14} />
              </View>
            )}

            <View style={styles.bubbleContainer}>
              <View style={[
                styles.bubble,
                msg.sender === 'user' ? styles.userBubble : styles.aiBubble
              ]}>
                <Text style={styles.bubbleText}>{msg.text}</Text>
              </View>

              {/* Rich Metadata for AI Responses */}
              {msg.sender === 'ai' && msg.confidence && (
                <GlassCard style={styles.metaCard} padding={Theme.spacing.md}>
                  {/* Confidence Row */}
                  <View style={styles.metaRow}>
                    <Award color={Theme.colors.accent} size={14} />
                    <Text style={styles.metaLabel}>Confidence: <Text style={{ color: Theme.colors.accent, fontWeight: 'bold' }}>{msg.confidence}%</Text></Text>
                    <TouchableOpacity style={styles.voicePlayBtn} onPress={() => startVoiceOutput(msg.text)}>
                      <Volume2 color={Theme.colors.primary} size={14} />
                      <Text style={styles.voicePlayText}>Read Aloud</Text>
                    </TouchableOpacity>
                  </View>

                  {/* Related Documents */}
                  {msg.docs && msg.docs.length > 0 && (
                    <View style={styles.metaSection}>
                      <Text style={styles.metaSectionTitle}>Reference Sources</Text>
                      {msg.docs.map(docId => {
                        const doc = MockDatabase.documents.find(d => d.id === docId);
                        if (!doc) return null;
                        return (
                          <TouchableOpacity 
                            key={docId} 
                            style={styles.docRefBtn}
                            onPress={() => navigateTo('DOC_CENTER', { docId })}
                          >
                            <FileText color="#EC4899" size={12} />
                            <Text style={styles.docRefName} numberOfLines={1}>{doc.title}</Text>
                            <ChevronRight color={Theme.colors.textDim} size={12} />
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                  )}

                  {/* Related Employees */}
                  {msg.employees && msg.employees.length > 0 && (
                    <View style={styles.metaSection}>
                      <Text style={styles.metaSectionTitle}>Knowledge Owners</Text>
                      <View style={styles.empRow}>
                        {msg.employees.map(empId => {
                          const emp = MockDatabase.employees.find(e => e.id === empId);
                          if (!emp) return null;
                          return (
                            <TouchableOpacity 
                              key={empId} 
                              style={styles.empChip}
                              onPress={() => navigateTo('EMPLOYEE_PROFILES', { empId })}
                            >
                              <Image source={{ uri: emp.avatar }} style={styles.empAvatarSmall} />
                              <Text style={styles.empChipName}>{emp.name.split(' ')[0]}</Text>
                            </TouchableOpacity>
                          );
                        })}
                      </View>
                    </View>
                  )}

                  {/* Citations Log */}
                  {msg.citations && (
                    <View style={styles.metaSection}>
                      <Text style={styles.metaSectionTitle}>Evidence Trail</Text>
                      {msg.citations.map((cit, idx) => (
                        <View key={idx} style={styles.citationRow}>
                          <CornerDownRight color={Theme.colors.textDim} size={10} />
                          <Text style={styles.citationText} numberOfLines={1}>{cit}</Text>
                        </View>
                      ))}
                    </View>
                  )}

                  {/* Suggested Followups */}
                  {msg.followUps && (
                    <View style={styles.metaSection}>
                      <Text style={styles.metaSectionTitle}>Suggested Follow-up</Text>
                      {msg.followUps.map((q, idx) => (
                        <TouchableOpacity 
                          key={idx} 
                          style={styles.followUpBtn}
                          onPress={() => handleSendQuery(q)}
                        >
                          <Compass color={Theme.colors.secondary} size={11} />
                          <Text style={styles.followUpText} numberOfLines={1}>{q}</Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </GlassCard>
              )}
            </View>
          </View>
        ))}

        {/* AI Thinking Animation */}
        {isThinking && (
          <View style={[styles.messageWrapper, styles.aiAlign]}>
            <View style={styles.aiAvatar}>
              <Sparkles color="#FFFFFF" size={14} />
            </View>
            <View style={[styles.bubble, styles.aiBubble, styles.thinkingBubble]}>
              <ActivityIndicator size="small" color={Theme.colors.primary} />
              <Text style={styles.thinkingText}>Cross-referencing Confluence & Slack graphs...</Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Input bar */}
      <View style={styles.inputBar}>
        <TouchableOpacity style={styles.micBtn} onPress={startVoiceInput}>
          <Mic color="#FFFFFF" size={20} />
        </TouchableOpacity>

        <TextInput
          style={styles.textInput}
          placeholder="Ask a question about deployments, billing, projects..."
          placeholderTextColor={Theme.colors.textDim}
          value={inputText}
          onChangeText={setInputText}
          onSubmitEditing={() => handleSendQuery(inputText)}
        />

        <TouchableOpacity 
          style={[styles.sendBtn, !inputText.trim() && styles.sendBtnDisabled]} 
          onPress={() => handleSendQuery(inputText)}
          disabled={!inputText.trim()}
        >
          <Send color="#FFFFFF" size={16} />
        </TouchableOpacity>
      </View>

      {/* Voice Input Modal Overlay */}
      {isVoiceInputActive && (
        <View style={styles.voiceOverlay}>
          <GlassCard style={styles.voiceCard} active={true}>
            <Text style={styles.voiceTitle}>Voice Synthesizer Input</Text>
            <WaveformVisualizer isAnimating={true} color={Theme.colors.primary} />
            <Text style={styles.voiceSubtitle}>{voiceText}</Text>
            <TouchableOpacity style={styles.voiceCancel} onPress={() => setIsVoiceInputActive(false)}>
              <Text style={styles.voiceCancelText}>Cancel Voice Session</Text>
            </TouchableOpacity>
          </GlassCard>
        </View>
      )}

      {/* Voice Output Modal Overlay */}
      {isVoiceOutputActive && (
        <View style={styles.voiceOverlay}>
          <GlassCard style={styles.voiceCard} active={true}>
            <Text style={styles.voiceTitle}>AI Voice Output Active</Text>
            <WaveformVisualizer isAnimating={true} color={Theme.colors.accent} />
            <Text style={styles.voiceSubtitle}>Reading search results via vocal simulator...</Text>
            <TouchableOpacity style={[styles.voiceCancel, { borderColor: Theme.colors.glassBorder }]} onPress={() => setIsVoiceOutputActive(false)}>
              <Text style={styles.voiceCancelText}>Mute Audio</Text>
            </TouchableOpacity>
          </GlassCard>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#07070E',
  },
  chatHeader: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderColor: Theme.colors.glassBorder,
    backgroundColor: 'rgba(15, 15, 30, 0.45)',
  },
  chatTitle: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.sm,
    fontWeight: 'bold',
    marginLeft: 8,
    flex: 1,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Theme.colors.accent,
    marginRight: 6,
  },
  onlineLabel: {
    color: Theme.colors.textMuted,
    fontSize: 10,
    fontWeight: '500',
  },
  messageScroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 90, // space for input bar + bottom tab bar
  },
  messageWrapper: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 10,
    width: '100%',
  },
  userAlign: {
    justifyContent: 'flex-end',
  },
  aiAlign: {
    justifyContent: 'flex-start',
  },
  aiAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  bubbleContainer: {
    flex: 1,
    maxWidth: SCREEN_WIDTH - 80,
  },
  bubble: {
    borderRadius: Theme.roundness.large,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  userBubble: {
    backgroundColor: 'rgba(59, 130, 246, 0.25)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.35)',
    alignSelf: 'flex-end',
  },
  aiBubble: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    alignSelf: 'flex-start',
  },
  bubbleText: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.base,
    lineHeight: 20,
  },
  thinkingBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  thinkingText: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.sm,
  },
  metaCard: {
    marginTop: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 6,
  },
  metaLabel: {
    color: Theme.colors.textMuted,
    fontSize: 11,
    flex: 1,
  },
  voicePlayBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  voicePlayText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  metaSection: {
    borderTopWidth: 1,
    borderColor: Theme.colors.glassBorder,
    paddingTop: 8,
    marginTop: 8,
  },
  metaSectionTitle: {
    color: Theme.colors.textDim,
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 0.5,
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  docRefBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    borderRadius: 6,
    padding: 6,
    marginBottom: 4,
    gap: 8,
  },
  docRefName: {
    color: '#FFFFFF',
    fontSize: 11,
    flex: 1,
  },
  empRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  empChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.25)',
    borderRadius: 14,
    paddingLeft: 4,
    paddingRight: 8,
    paddingVertical: 3,
    gap: 6,
  },
  empAvatarSmall: {
    width: 18,
    height: 18,
    borderRadius: 9,
  },
  empChipName: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '500',
  },
  citationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 3,
  },
  citationText: {
    color: Theme.colors.textMuted,
    fontSize: 10,
  },
  followUpBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 8,
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    borderRadius: 6,
    marginBottom: 4,
  },
  followUpText: {
    color: Theme.colors.textMuted,
    fontSize: 11,
    flex: 1,
  },
  inputBar: {
    height: 52,
    backgroundColor: '#0F0F1E',
    borderTopWidth: 1,
    borderColor: Theme.colors.glassBorder,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  micBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  textInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.base,
    height: '100%',
    paddingRight: 8,
  },
  sendBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendBtnDisabled: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    opacity: 0.5,
  },
  voiceOverlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(7, 7, 14, 0.92)',
    zIndex: 999,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  voiceCard: {
    width: '100%',
    maxWidth: 320,
    alignItems: 'center',
    paddingVertical: 24,
  },
  voiceTitle: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.md,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  voiceSubtitle: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.sm,
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 20,
    height: 20,
  },
  voiceCancel: {
    borderWidth: 1.2,
    borderColor: Theme.colors.danger,
    borderRadius: Theme.roundness.medium,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  voiceCancelText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  }
});
