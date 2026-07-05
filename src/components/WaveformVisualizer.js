import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Animated } from 'react-native';
import { Theme } from '../theme/theme';

export default function WaveformVisualizer({ 
  isAnimating = false, 
  color = Theme.colors.primary, 
  barCount = 18 
}) {
  const anims = useRef([...Array(barCount)].map(() => new Animated.Value(4))).current;
  const timer = useRef(null);

  useEffect(() => {
    if (isAnimating) {
      const animate = () => {
        anims.forEach((anim) => {
          Animated.timing(anim, {
            toValue: Math.random() * 32 + 6,
            duration: 120 + Math.random() * 100,
            useNativeDriver: false,
          }).start();
        });
        timer.current = setTimeout(animate, 150);
      };
      animate();
    } else {
      anims.forEach((anim) => {
        Animated.spring(anim, {
          toValue: 4,
          friction: 4,
          useNativeDriver: false,
        }).start();
      });
      if (timer.current) clearTimeout(timer.current);
    }

    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [isAnimating]);

  return (
    <View style={styles.container}>
      {anims.map((anim, index) => (
        <Animated.View 
          key={index} 
          style={[
            styles.bar, 
            { 
              height: anim,
              backgroundColor: color,
              opacity: isAnimating ? 0.9 : 0.4
            }
          ]} 
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    gap: 3,
  },
  bar: {
    width: 3.5,
    borderRadius: 2,
  }
});
