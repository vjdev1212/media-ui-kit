import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from './Themed';
import MediaLogo from './MediaLogo';
import { spacing } from './theme';

export default function PosterCaption({ logo, title, overview }: {
  logo?: string;
  title: string;
  overview?: string;
}) {
  return (
    <>
      <View style={styles.logo}><MediaLogo logo={logo ?? ''} title={title} /></View>
      {!!overview?.trim() && <Text style={styles.overview} numberOfLines={2}>{overview}</Text>}
    </>
  );
}

const styles = StyleSheet.create({
  logo: { marginBottom: spacing.xs },
  overview: {
    paddingBottom: spacing.sm, fontSize: 14, lineHeight: 22, maxWidth: 600,
    alignSelf: 'center', textAlign: 'center', color: '#FFFFFF', opacity: 0.82,
    textShadowColor: 'rgba(0,0,0,0.6)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 2,
  },
});
