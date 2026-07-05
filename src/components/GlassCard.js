import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Theme } from '../theme/theme';

export default function GlassCard({ 
  children, 
  style, 
  gradientColors, 
  active = false,
  padding = Theme.spacing.md 
}) {
  const defaultColors = gradientColors || Theme.colors.gradients.card;
  const activeBorder = active ? Theme.colors.glassBorderActive : Theme.colors.glassBorder;

  return (
    <View style={[styles.outerContainer, { borderColor: activeBorder, borderRadius: Theme.roundness.large }, style]}>
      <LinearGradient
        colors={defaultColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.innerContainer, { padding }]}
      >
        {children}
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    borderWidth: 1.2,
    backgroundColor: 'rgba(15, 15, 30, 0.4)',
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 16,
    elevation: 8,
  },
  innerContainer: {
    width: '100%',
  }
});
