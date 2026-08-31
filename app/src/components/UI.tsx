import React from 'react';
import {
  Pressable, StyleSheet, Text, View, ViewStyle, TextStyle,
} from 'react-native';
import { colors, fonts, radii } from '../theme/theme';

export function SectionLabel({ children, style }: { children: React.ReactNode; style?: TextStyle }) {
  return <Text style={[styles.sectionLabel, style]}>{children}</Text>;
}

export function PrimaryButton({
  label, onPress, style,
}: { label: string; onPress: () => void; style?: ViewStyle }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.primaryBtn, pressed && styles.primaryBtnPressed, style]}
    >
      <Text style={styles.primaryBtnLabel}>{label}</Text>
    </Pressable>
  );
}

export function SecondaryButton({
  label, onPress, style,
}: { label: string; onPress: () => void; style?: ViewStyle }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.secondaryBtn, pressed && styles.secondaryBtnPressed, style]}
    >
      <Text style={styles.secondaryBtnLabel}>{label}</Text>
    </Pressable>
  );
}

export function Chip({
  label, active, onPress,
}: { label: string; active?: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        active && styles.chipActive,
        pressed && styles.chipPressed,
      ]}
    >
      <Text style={[styles.chipLabel, active && styles.chipLabelActive]}>{label}</Text>
    </Pressable>
  );
}

export function Divider({ heavy, style }: { heavy?: boolean; style?: ViewStyle }) {
  return <View style={[heavy ? styles.dividerHeavy : styles.divider, style]} />;
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <View style={styles.tag}>
      <Text style={styles.tagLabel}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionLabel: {
    fontFamily: fonts.serifMedium,
    fontSize: 10,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    color: colors.faint,
  },
  primaryBtn: {
    minHeight: 50,
    borderRadius: radii.sharp,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  primaryBtnPressed: { backgroundColor: colors.greenDark },
  primaryBtnLabel: {
    fontFamily: fonts.serifMedium,
    color: colors.paper,
    fontSize: 15.5,
  },
  secondaryBtn: {
    minHeight: 46,
    borderRadius: radii.sharp,
    borderWidth: 1,
    borderColor: colors.hairline,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  secondaryBtnPressed: { borderColor: colors.ink },
  secondaryBtnLabel: {
    fontFamily: fonts.serif,
    color: colors.inkSoft,
    fontSize: 14,
  },
  chip: {
    borderWidth: 1,
    borderColor: colors.greenTintBorder,
    backgroundColor: colors.greenTint,
    borderRadius: radii.sharp,
    paddingHorizontal: 12,
    paddingVertical: 8,
    minHeight: 38,
    justifyContent: 'center',
  },
  chipActive: { backgroundColor: colors.green, borderColor: colors.green },
  chipPressed: { opacity: 0.85 },
  chipLabel: { fontFamily: fonts.serif, fontSize: 13, color: colors.greenDark },
  chipLabelActive: { color: colors.paper },
  divider: { height: StyleSheet.hairlineWidth * 1.5, backgroundColor: colors.hairline },
  dividerHeavy: { height: 2, backgroundColor: colors.ink },
  tag: {
    backgroundColor: colors.greenTint,
    borderRadius: radii.sharp,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  tagLabel: { fontFamily: fonts.serif, fontSize: 11, letterSpacing: 0.3, color: colors.greenDark },
});
