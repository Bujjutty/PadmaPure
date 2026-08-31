import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useApp, Screen } from '../state/AppState';
import { colors, fonts } from '../theme/theme';

interface TabDef {
  id: Screen;
  label: string;
  showsCartCount?: boolean;
}

const TABS: TabDef[] = [
  { id: 'home', label: 'Home' },
  { id: 'browse', label: 'Browse' },
  { id: 'goals', label: 'Goals' },
  { id: 'orders', label: 'Orders' },
];

export function TabBar() {
  const { screen, goTo, cartCount } = useApp();

  return (
    <View style={styles.root}>
      {TABS.map((t) => {
        const active = screen === t.id;
        return (
          <Pressable key={t.id} onPress={() => goTo(t.id)} style={styles.tab}>
            <View style={[styles.dot, active && styles.dotActive]} />
            <Text style={[styles.label, active && styles.labelActive]}>{t.label}</Text>
          </Pressable>
        );
      })}
      <View style={styles.tab}>
        <View style={styles.dot} />
        <Text style={styles.label}>Cart · {cartCount}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth * 1.5,
    borderTopColor: colors.hairline,
    backgroundColor: colors.paper,
    paddingTop: 8,
    paddingBottom: 4,
    paddingHorizontal: 6,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 8,
    minHeight: 48,
  },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: 'transparent' },
  dotActive: { backgroundColor: colors.green },
  label: { fontFamily: fonts.serif, fontSize: 11.5, color: colors.faint },
  labelActive: { fontFamily: fonts.serifMedium, color: colors.ink, fontWeight: '600' },
});
