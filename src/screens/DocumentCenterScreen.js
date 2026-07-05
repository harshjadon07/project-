import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  TextInput,
  ActivityIndicator
} from 'react-native';
import { 
  FileText, 
  Search, 
  UploadCloud, 
  AlertTriangle, 
  Clock, 
  Plus, 
  Check, 
  ChevronRight,
  TrendingUp,
  Award,
  Layers,
  Archive,
  RefreshCw
} from 'lucide-react-native';
import { Theme } from '../theme/theme';
import GlassCard from '../components/GlassCard';
import { MockDatabase } from '../data/mockData';

// Custom Progress Bar for Cross Platform stability
function ProgressBar({ progress, color = Theme.colors.primary }) {
  return (
    <View style={styles.progBg}>
      <View style={[styles.progFill, { width: `${progress * 100}%`, backgroundColor: color }]} />
    </View>
  );
}

export default function DocumentCenterScreen({ navigateTo, initialDocId }) {
  const [docs, setDocs] = useState(MockDatabase.documents);
  const [activeTab, setActiveTab] = useState('ALL'); // 'ALL', 'OUTDATED', 'DUPLICATES'
  const [search, setSearch] = useState('');
  const [selectedDocId, setSelectedDocId] = useState(initialDocId || null);

  // Upload simulator states
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStep, setUploadStep] = useState(0); // 0: upload, 1: OCR, 2: Deduplication, 3: Syncing, 4: Done
  const [uploadProgress, setUploadProgress] = useState(0);
  const [newDocName, setNewDocName] = useState('');

  useEffect(() => {
    if (initialDocId) {
      setSelectedDocId(initialDocId);
    }
  }, [initialDocId]);

  // Simulated Upload Trigger
  const handleUploadSubmit = () => {
    if (!newDocName.trim()) return;
    setIsUploading(true);
    setUploadStep(0);
    setUploadProgress(0.15);

    // Timeline for simulated operations
    setTimeout(() => {
      setUploadStep(1); // OCR
      setUploadProgress(0.4);
    }, 1200);

    setTimeout(() => {
      setUploadStep(2); // Deduplication
      setUploadProgress(0.7);
    }, 2400);

    setTimeout(() => {
      setUploadStep(3); // Syncing
      setUploadProgress(0.9);
    }, 3600);

    setTimeout(() => {
      // Create new document in database
      const newDoc = {
        id: `doc-${Date.now()}`,
        title: newDocName.endsWith('.pdf') ? newDocName : `${newDocName}.pdf`,
        type: 'PDF',
        summary: 'Automatically synthesized by KnowledgeGraph AI OCR pipeline. Contains details on staging secrets and vault encryption integrations.',
        topics: ['Security', 'Vault', 'Secrets'],
        tags: ['Synced', 'Auto-Indexed'],
        ownerId: 'emp-5',
        ownerName: 'Marcus Vance',
        uploadDate: new Date().toISOString().split('T')[0],
        size: '1.2 MB',
        version: '1.0',
        versions: [{ version: '1.0', date: 'Just now', author: 'Marcus Vance', comment: 'Uploaded and OCR indexed.' }],
        isOutdated: false,
        isDuplicate: false,
        aiRecommendations: ['Perform security classification check', 'Associate this doc with Project Atlas repo']
      };

      setDocs(prev => [newDoc, ...prev]);
      setSelectedDocId(newDoc.id);
      setIsUploading(false);
      setNewDocName('');
      setUploadProgress(1.0);
    }, 4800);
  };

  const handleMergeDuplicate = (docId, parentId) => {
    // Delete duplicate, or update statuses
    alert(`Merging duplicate elements of ${docId} into original source ${parentId}.`);
    setDocs(prev => prev.filter(d => d.id !== docId));
    setSelectedDocId(parentId);
  };

  const filteredDocs = docs.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(search.toLowerCase());
    if (activeTab === 'OUTDATED') return matchesSearch && doc.isOutdated;
    if (activeTab === 'DUPLICATES') return matchesSearch && doc.isDuplicate;
    return matchesSearch;
  });

  const selectedDoc = docs.find(d => d.id === selectedDocId);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <View style={styles.screenHeader}>
        <Text style={styles.title}>Document Center</Text>
        <Text style={styles.subtitle}>Upload internal guidelines or PDFs. AI handles OCR, summaries, and duplicates.</Text>
      </View>

      {/* Tabs Row */}
      <View style={styles.tabsRow}>
        {['ALL', 'OUTDATED', 'DUPLICATES'].map((tab) => (
          <TouchableOpacity 
            key={tab} 
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Search and Upload bar */}
      <View style={styles.searchBarRow}>
        <View style={styles.searchContainer}>
          <Search color={Theme.colors.textDim} size={16} />
          <TextInput 
            style={styles.searchInput} 
            placeholder="Search indexed files..." 
            placeholderTextColor={Theme.colors.textDim}
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      {/* Upload simulator Card */}
      <GlassCard style={styles.uploadCard}>
        {isUploading ? (
          <View style={styles.uploadingContainer}>
            <ActivityIndicator size="small" color={Theme.colors.primary} />
            <Text style={styles.uploadStepText}>
              {uploadStep === 0 && "Uploading document stream..."}
              {uploadStep === 1 && "Running AI OCR text extraction..."}
              {uploadStep === 2 && "Performing organization deduplication match..."}
              {uploadStep === 3 && "Constructing Neo4j relationship paths..."}
            </Text>
            <ProgressBar progress={uploadProgress} color={Theme.colors.primary} />
            <Text style={styles.uploadProgLabel}>{Math.round(uploadProgress * 100)}% Complete</Text>
          </View>
        ) : (
          <View style={styles.uploadInputRow}>
            <TextInput
              style={styles.uploadInput}
              placeholder="Name new PDF or file to index..."
              placeholderTextColor={Theme.colors.textDim}
              value={newDocName}
              onChangeText={setNewDocName}
            />
            <TouchableOpacity style={styles.uploadBtn} onPress={handleUploadSubmit}>
              <Plus color="#FFFFFF" size={16} />
              <Text style={styles.uploadBtnText}>Upload</Text>
            </TouchableOpacity>
          </View>
        )}
      </GlassCard>

      {/* Main split dashboard view */}
      <View style={styles.contentSplit}>
        {/* Document list */}
        <View style={styles.listContainer}>
          {filteredDocs.length === 0 ? (
            <View style={styles.emptyList}>
              <Text style={styles.emptyText}>No matching documents indexed.</Text>
            </View>
          ) : (
            filteredDocs.map((doc) => {
              const isSelected = selectedDocId === doc.id;
              return (
                <TouchableOpacity 
                  key={doc.id} 
                  style={[styles.docItem, isSelected && styles.docItemActive]}
                  onPress={() => setSelectedDocId(doc.id)}
                >
                  <View style={[styles.docIconBg, doc.isOutdated && { backgroundColor: 'rgba(239, 68, 68, 0.1)' }]}>
                    <FileText color={doc.isOutdated ? Theme.colors.danger : Theme.colors.secondary} size={18} />
                  </View>
                  <View style={styles.docMeta}>
                    <Text style={styles.docTitle} numberOfLines={1}>{doc.title}</Text>
                    <Text style={styles.docOwner}>{doc.ownerName} • {doc.uploadDate}</Text>
                  </View>
                  {doc.isOutdated && (
                    <View style={styles.badgeDanger}>
                      <Text style={styles.badgeText}>Outdated</Text>
                    </View>
                  )}
                  {doc.isDuplicate && (
                    <View style={styles.badgeWarning}>
                      <Text style={styles.badgeText}>Duplicate</Text>
                    </View>
                  )}
                </TouchableOpacity>
              );
            })
          )}
        </View>

        {/* Selected Document Details Drawer */}
        {selectedDoc && (
          <GlassCard style={styles.detailsCard} active={true}>
            <View style={styles.detailsHeader}>
              <FileText color={Theme.colors.secondary} size={24} />
              <View style={styles.detailsMeta}>
                <Text style={styles.detailsTitle}>{selectedDoc.title}</Text>
                <Text style={styles.detailsSize}>{selectedDoc.size} • Version {selectedDoc.version}</Text>
              </View>
            </View>

            {/* Outdated Warning */}
            {selectedDoc.isOutdated && (
              <View style={styles.alertDanger}>
                <AlertTriangle color={Theme.colors.danger} size={16} />
                <Text style={styles.alertDangerText}>
                  <Text style={{ fontWeight: 'bold' }}>Deprecated Doc: </Text>
                  {selectedDoc.outdatedReason}
                </Text>
              </View>
            )}

            {/* Duplicate Warning */}
            {selectedDoc.isDuplicate && (
              <View style={styles.alertWarning}>
                <Layers color={Theme.colors.warning} size={16} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.alertWarningText}>
                    <Text style={{ fontWeight: 'bold' }}>Duplicate Detected: </Text>
                    {selectedDoc.duplicateReason}
                  </Text>
                  <TouchableOpacity 
                    style={styles.mergeBtn} 
                    onPress={() => handleMergeDuplicate(selectedDoc.id, selectedDoc.duplicateOf)}
                  >
                    <Text style={styles.mergeBtnText}>Merge with Original</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {/* Summary */}
            <View style={styles.detailSection}>
              <Text style={styles.sectionHeading}>AI Summary</Text>
              <Text style={styles.summaryText}>{selectedDoc.summary}</Text>
            </View>

            {/* Topics & Tags */}
            <View style={styles.detailSection}>
              <Text style={styles.sectionHeading}>Topics & Tags</Text>
              <View style={styles.tagsContainer}>
                {selectedDoc.topics.map(topic => (
                  <View key={topic} style={styles.topicChip}>
                    <Text style={styles.topicChipText}>{topic}</Text>
                  </View>
                ))}
                {selectedDoc.tags.map(tag => (
                  <View key={tag} style={styles.tagChip}>
                    <Text style={styles.tagChipText}>{tag}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* AI Recommendations */}
            <View style={styles.detailSection}>
              <Text style={styles.sectionHeading}>AI Action Recommendations</Text>
              {selectedDoc.aiRecommendations.map((rec, idx) => (
                <View key={idx} style={styles.recRow}>
                  <Check color={Theme.colors.accent} size={14} />
                  <Text style={styles.recText}>{rec}</Text>
                </View>
              ))}
            </View>

            {/* Version History */}
            <View style={styles.detailSection}>
              <Text style={styles.sectionHeading}>Version History</Text>
              {selectedDoc.versions.map((ver, idx) => (
                <View key={idx} style={styles.verRow}>
                  <Clock color={Theme.colors.textDim} size={12} />
                  <View style={styles.verContent}>
                    <Text style={styles.verTitle}>v{ver.version} • {ver.author}</Text>
                    <Text style={styles.verComment}>"{ver.comment}"</Text>
                  </View>
                  <Text style={styles.verDate}>{ver.date}</Text>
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
  tabsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  tab: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: Theme.roundness.medium,
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
  },
  tabActive: {
    backgroundColor: 'rgba(139, 92, 246, 0.15)',
    borderColor: Theme.colors.primary,
  },
  tabText: {
    color: Theme.colors.textMuted,
    fontSize: 12,
    fontWeight: '600',
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  searchBarRow: {
    marginBottom: 12,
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
  uploadCard: {
    marginBottom: 16,
  },
  uploadInputRow: {
    flexDirection: 'row',
    gap: 10,
  },
  uploadInput: {
    flex: 1,
    color: '#FFFFFF',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 38,
    fontSize: Theme.typography.sizes.sm,
  },
  uploadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.primary,
    borderRadius: 8,
    paddingHorizontal: 12,
    gap: 6,
  },
  uploadBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  uploadingContainer: {
    alignItems: 'center',
    paddingVertical: 4,
  },
  uploadStepText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
  },
  progBg: {
    width: '100%',
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 3,
    overflow: 'hidden',
    marginVertical: 6,
  },
  progFill: {
    height: '100%',
    borderRadius: 3,
  },
  uploadProgLabel: {
    color: Theme.colors.textDim,
    fontSize: 10,
    fontWeight: 'bold',
  },
  contentSplit: {
    gap: 16,
  },
  listContainer: {
    gap: 8,
  },
  emptyList: {
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    borderRadius: Theme.roundness.medium,
  },
  emptyText: {
    color: Theme.colors.textDim,
    fontSize: Theme.typography.sizes.sm,
  },
  docItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: Theme.roundness.medium,
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
  },
  docItemActive: {
    backgroundColor: 'rgba(59, 130, 246, 0.08)',
    borderColor: Theme.colors.secondary,
  },
  docIconBg: {
    width: 36,
    height: 36,
    borderRadius: 6,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  docMeta: {
    flex: 1,
  },
  docTitle: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.base,
    fontWeight: '600',
  },
  docOwner: {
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
  badgeWarning: {
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    borderWidth: 1,
    borderColor: Theme.colors.warning,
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
  detailsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  detailsMeta: {
    flex: 1,
  },
  detailsTitle: {
    color: '#FFFFFF',
    fontSize: Theme.typography.sizes.md,
    fontWeight: 'bold',
  },
  detailsSize: {
    color: Theme.colors.textDim,
    fontSize: Theme.typography.sizes.xs,
    marginTop: 2,
  },
  alertDanger: {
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
  alertDangerText: {
    color: '#FCA5A5',
    fontSize: Theme.typography.sizes.sm,
    lineHeight: 18,
    flex: 1,
  },
  alertWarning: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(245, 158, 11, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.25)',
    borderRadius: Theme.roundness.medium,
    padding: 10,
    marginBottom: 16,
    gap: 8,
  },
  alertWarningText: {
    color: '#FDE047',
    fontSize: Theme.typography.sizes.sm,
    lineHeight: 18,
  },
  mergeBtn: {
    marginTop: 8,
    backgroundColor: 'rgba(245, 158, 11, 0.2)',
    borderWidth: 1,
    borderColor: Theme.colors.warning,
    borderRadius: 6,
    paddingVertical: 5,
    paddingHorizontal: 12,
    alignSelf: 'flex-start',
  },
  mergeBtnText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  detailSection: {
    borderTopWidth: 1,
    borderColor: Theme.colors.glassBorder,
    paddingTop: 12,
    marginTop: 12,
  },
  sectionHeading: {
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
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  topicChip: {
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.25)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  topicChipText: {
    color: Theme.colors.secondary,
    fontSize: 10,
    fontWeight: '600',
  },
  tagChip: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  tagChipText: {
    color: Theme.colors.textMuted,
    fontSize: 10,
  },
  recRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  recText: {
    color: Theme.colors.textMuted,
    fontSize: Theme.typography.sizes.sm,
  },
  verRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  verContent: {
    flex: 1,
  },
  verTitle: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
  verComment: {
    color: Theme.colors.textDim,
    fontSize: 10,
    marginTop: 2,
  },
  verDate: {
    color: Theme.colors.textDim,
    fontSize: 10,
  }
});
