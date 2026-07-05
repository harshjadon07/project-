import React, { useState, useEffect, useRef } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TouchableOpacity, 
  PanResponder, 
  Dimensions, 
  ActivityIndicator 
} from 'react-native';
import Svg, { G, Line, Circle, Text as SvgText } from 'react-native-svg';
import { Theme } from '../theme/theme';
import GlassCard from './GlassCard';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Node colors mapping
const getNodeColor = (type) => {
  switch (type) {
    case 'employee': return Theme.colors.primary;
    case 'project': return Theme.colors.secondary;
    case 'meeting': return Theme.colors.accent;
    case 'department': return Theme.colors.warning;
    case 'document': return '#EC4899'; // Pink
    case 'database': return '#06B6D4'; // Cyan
    case 'api': return '#A855F7'; // Light Purple
    case 'repository': return '#14B8A6'; // Teal
    default: return '#64748B'; // Slate
  }
};

export default function InteractiveGraph({ data, onSelectNode, selectedNodeId }) {
  const [nodes, setNodes] = useState([]);
  const [links, setLinks] = useState([]);
  const [scale, setScale] = useState(0.85);
  const [pan, setPan] = useState({ x: 50, y: 50 });
  const [hoveredNode, setHoveredNode] = useState(null);
  const [loading, setLoading] = useState(true);

  const physicsRef = useRef({
    nodes: [],
    links: [],
    draggedNodeId: null,
    width: 600,
    height: 500,
  });

  const requestRef = useRef();

  // Initialize nodes and links
  useEffect(() => {
    if (!data || !data.nodes) return;

    const width = 600;
    const height = 500;

    // Deep copy and enrich nodes with coordinates/velocities
    const initializedNodes = data.nodes.map((node, index) => {
      // Place nodes in a circle initially to distribute them
      const angle = (index / data.nodes.length) * 2 * Math.PI;
      const radius = 150 + Math.random() * 50;
      return {
        ...node,
        x: width / 2 + Math.cos(angle) * radius,
        y: height / 2 + Math.sin(angle) * radius,
        vx: 0,
        vy: 0,
        fixed: false,
      };
    });

    const initializedLinks = data.links.map(link => ({ ...link }));

    physicsRef.current.nodes = initializedNodes;
    physicsRef.current.links = initializedLinks;
    physicsRef.current.width = width;
    physicsRef.current.height = height;

    setNodes(initializedNodes);
    setLinks(initializedLinks);
    setLoading(false);

    // Physics constants
    const kRepulsion = 450;
    const kAttraction = 0.045;
    const desiredLength = 90;
    const kGravity = 0.02;
    const friction = 0.78;

    const tick = () => {
      const { nodes: pNodes, links: pLinks, draggedNodeId, width: w, height: h } = physicsRef.current;
      const center = { x: w / 2, y: h / 2 };

      // 1. Repulsion between every pair of nodes
      for (let i = 0; i < pNodes.length; i++) {
        let n1 = pNodes[i];
        for (let j = i + 1; j < pNodes.length; j++) {
          let n2 = pNodes[j];
          let dx = n2.x - n1.x;
          let dy = n2.y - n1.y;
          if (dx === 0) dx = 0.1;
          let dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 1) dist = 1;
          
          let force = kRepulsion / (dist * dist);
          if (force > 6) force = 6; // clamp force

          let fx = (dx / dist) * force;
          let fy = (dy / dist) * force;

          if (n1.id !== draggedNodeId) {
            n1.vx -= fx;
            n1.vy -= fy;
          }
          if (n2.id !== draggedNodeId) {
            n2.vx += fx;
            n2.vy += fy;
          }
        }
      }

      // 2. Attraction along links
      pLinks.forEach(link => {
        const sourceNode = pNodes.find(n => n.id === link.source);
        const targetNode = pNodes.find(n => n.id === link.target);

        if (sourceNode && targetNode) {
          let dx = targetNode.x - sourceNode.x;
          let dy = targetNode.y - sourceNode.y;
          if (dx === 0) dx = 0.1;
          let dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 1) dist = 1;

          let force = kAttraction * (dist - desiredLength);
          let fx = (dx / dist) * force;
          let fy = (dy / dist) * force;

          if (sourceNode.id !== draggedNodeId) {
            sourceNode.vx += fx;
            sourceNode.vy += fy;
          }
          if (targetNode.id !== draggedNodeId) {
            targetNode.vx -= fx;
            targetNode.vy -= fy;
          }
        }
      });

      // 3. Gravity attraction to center, damping & position update
      pNodes.forEach(node => {
        if (node.id === draggedNodeId) return;

        let dx = center.x - node.x;
        let dy = center.y - node.y;
        let dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 1) {
          let force = kGravity * dist;
          node.vx += (dx / dist) * force;
          node.vy += (dy / dist) * force;
        }

        // Apply velocities with damping
        node.vx *= friction;
        node.vy *= friction;
        node.x += node.vx;
        node.y += node.vy;
      });

      // Force UI update
      setNodes([...pNodes]);

      requestRef.current = requestAnimationFrame(tick);
    };

    requestRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(requestRef.current);
    };
  }, [data]);

  // Gestures handler for dragging node or panning graph
  const dragStartPos = useRef({ x: 0, y: 0 });
  const panStartPos = useRef({ x: 0, y: 0 });
  const gestureMode = useRef('none'); // 'pan' or 'drag'

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt, gestureState) => {
        const { locationX, locationY, pageX, pageY } = evt.nativeEvent;
        
        // In SVG coordinates, account for scale and pan offset
        const clickX = (locationX - pan.x) / scale;
        const clickY = (locationY - pan.y) / scale;

        // Find if a node was clicked (touch radius 24px)
        let clickedNode = null;
        for (let node of physicsRef.current.nodes) {
          const dx = node.x - clickX;
          const dy = node.y - clickY;
          if (Math.sqrt(dx * dx + dy * dy) < 26) {
            clickedNode = node;
            break;
          }
        }

        if (clickedNode) {
          gestureMode.current = 'drag';
          physicsRef.current.draggedNodeId = clickedNode.id;
          dragStartPos.current = { x: clickedNode.x, y: clickedNode.y };
        } else {
          gestureMode.current = 'pan';
          panStartPos.current = { x: pan.x, y: pan.y };
        }
      },
      onPanResponderMove: (evt, gestureState) => {
        if (gestureMode.current === 'drag' && physicsRef.current.draggedNodeId) {
          const draggedId = physicsRef.current.draggedNodeId;
          const node = physicsRef.current.nodes.find(n => n.id === draggedId);
          if (node) {
            // Apply scale delta
            node.x = dragStartPos.current.x + gestureState.dx / scale;
            node.y = dragStartPos.current.y + gestureState.dy / scale;
            node.vx = 0;
            node.vy = 0;
          }
        } else if (gestureMode.current === 'pan') {
          setPan({
            x: panStartPos.current.x + gestureState.dx,
            y: panStartPos.current.y + gestureState.dy,
          });
        }
      },
      onPanResponderRelease: (evt, gestureState) => {
        if (gestureMode.current === 'drag' && physicsRef.current.draggedNodeId) {
          const draggedId = physicsRef.current.draggedNodeId;
          if (Math.abs(gestureState.dx) < 4 && Math.abs(gestureState.dy) < 4) {
            // It was a click/tap instead of a drag!
            onSelectNode(draggedId);
          }
        }
        physicsRef.current.draggedNodeId = null;
        gestureMode.current = 'none';
      },
    })
  ).current;

  const zoomIn = () => setScale(prev => Math.min(prev + 0.15, 2.0));
  const zoomOut = () => setScale(prev => Math.max(prev - 0.15, 0.3));
  const zoomReset = () => {
    setScale(0.8);
    setPan({ x: 50, y: 50 });
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color={Theme.colors.primary} />
        <Text style={styles.loadingText}>Synthesizing Knowledge Graph...</Text>
      </View>
    );
  }

  // Filter linked paths to highlight relations of selectedNode
  const isHighlighted = (nodeId) => {
    if (!selectedNodeId) return true;
    if (selectedNodeId === nodeId) return true;
    return links.some(link => 
      (link.source === selectedNodeId && link.target === nodeId) ||
      (link.target === selectedNodeId && link.source === nodeId)
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.controls}>
        <TouchableOpacity style={styles.btn} onPress={zoomIn}>
          <Text style={styles.btnText}>+</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={zoomOut}>
          <Text style={styles.btnText}>−</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, styles.fitBtn]} onPress={zoomReset}>
          <Text style={styles.fitText}>RESET</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.canvasContainer} {...panResponder.panHandlers}>
        <Svg width="100%" height="100%" style={styles.svg}>
          <G transform={`translate(${pan.x}, ${pan.y}) scale(${scale})`}>
            {/* Draw Links */}
            {links.map((link, idx) => {
              const sourceNode = nodes.find(n => n.id === link.source);
              const targetNode = nodes.find(n => n.id === link.target);
              if (!sourceNode || !targetNode) return null;

              const highlight = 
                !selectedNodeId || 
                (selectedNodeId === sourceNode.id || selectedNodeId === targetNode.id);

              return (
                <Line
                  key={`link-${idx}`}
                  x1={sourceNode.x}
                  y1={sourceNode.y}
                  x2={targetNode.x}
                  y2={targetNode.y}
                  stroke={highlight ? Theme.colors.secondary : 'rgba(255,255,255,0.08)'}
                  strokeWidth={highlight ? 1.5 : 0.8}
                  opacity={highlight ? 0.45 : 0.15}
                />
              );
            })}

            {/* Draw Nodes */}
            {nodes.map(node => {
              const isSelected = selectedNodeId === node.id;
              const opacity = isHighlighted(node.id) ? 1.0 : 0.25;
              const radius = isSelected ? 16 : 12;
              const color = getNodeColor(node.type);

              return (
                <G key={node.id}>
                  {/* Outer Glow Ring for Selected Node */}
                  {isSelected && (
                    <Circle
                      cx={node.x}
                      cy={node.y}
                      r={radius + 6}
                      fill="transparent"
                      stroke={color}
                      strokeWidth={1.5}
                      strokeDasharray="4, 2"
                      opacity={0.8}
                    />
                  )}

                  {/* Core Node */}
                  <Circle
                    cx={node.x}
                    cy={node.y}
                    r={radius}
                    fill={color}
                    opacity={opacity}
                    stroke={isSelected ? '#FFFFFF' : 'transparent'}
                    strokeWidth={1.5}
                  />

                  {/* Hover or Large Zoom Labels */}
                  <SvgText
                    x={node.x}
                    y={node.y + radius + 15}
                    fill={isSelected ? '#FFFFFF' : Theme.colors.textMuted}
                    fontSize={11}
                    fontWeight={isSelected ? 'bold' : 'normal'}
                    textAnchor="middle"
                    opacity={opacity}
                  >
                    {node.label}
                  </SvgText>
                </G>
              );
            })}
          </G>
        </Svg>
      </View>

      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: Theme.colors.primary }]} />
          <Text style={styles.legendText}>People</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: Theme.colors.secondary }]} />
          <Text style={styles.legendText}>Projects</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: Theme.colors.accent }]} />
          <Text style={styles.legendText}>Meetings</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: '#EC4899' }]} />
          <Text style={styles.legendText}>Docs</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: 480,
    backgroundColor: '#0F0F20',
    borderRadius: Theme.roundness.large,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    position: 'relative',
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: Theme.colors.textMuted,
    marginTop: 12,
    fontSize: Theme.typography.sizes.sm,
  },
  canvasContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  svg: {
    width: '100%',
    height: '100%',
  },
  controls: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 10,
    flexDirection: 'column',
    gap: 8,
  },
  btn: {
    width: 36,
    height: 36,
    backgroundColor: 'rgba(25, 25, 50, 0.85)',
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  fitBtn: {
    width: 'auto',
    paddingHorizontal: 8,
    height: 28,
  },
  fitText: {
    color: Theme.colors.textMuted,
    fontSize: 9,
    fontWeight: 'bold',
  },
  legend: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    backgroundColor: 'rgba(15, 15, 30, 0.75)',
    paddingVertical: 6,
    borderRadius: Theme.roundness.medium,
    borderWidth: 1,
    borderColor: Theme.colors.glassBorder,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    color: Theme.colors.textMuted,
    fontSize: 10,
  }
});
