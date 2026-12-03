import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import PosterVignette from './PosterVignette';

export default function PosterEffects() {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <LinearGradient
        colors={['transparent', 'rgba(0, 0, 0, 0.12)', 'rgba(0, 0, 0, 0.76)']}
        locations={[0, 0.58, 1]}
        start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <PosterVignette />
    </View>
  );
}
