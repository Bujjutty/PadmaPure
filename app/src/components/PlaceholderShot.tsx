import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors, fonts } from '../theme/theme';

// Stand-in for real pack photography (design canvas used a diagonal-stripe
// swatch for every placeheld shot). Swap for an <Image> once real pack shots
// land — every call site passes a caption describing what should go there.
export function PlaceholderShot({
  caption, style, showCaption = true,
}: { caption?: string; style?: ViewStyle; showCaption?: boolean }) {
  return (
    <View style={[styles.box, style]}>
      {showCaption && caption ? (
        <Text style={styles.caption} numberOfLines={2}>{caption}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: colors.placeholderA,
    borderWidth: 1,
    borderColor: colors.placeholderB,
    justifyContent: 'flex-end',
    padding: 8,
    overflow: 'hidden',
  },
  caption: {
    fontFamily: fonts.serif,
    fontSize: 9,
    color: colors.muted,
  },
});
