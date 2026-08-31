import React from 'react';
import {
  Pressable, ScrollView, StyleSheet, Text, View,
} from 'react-native';
import { useApp } from '../state/AppState';
import { colors, fonts } from '../theme/theme';
import { SectionLabel, PrimaryButton, Chip, Divider } from '../components/UI';
import { PlaceholderShot } from '../components/PlaceholderShot';
import { RICE, GOAL_CHIPS, GRAIN_FORMS } from '../data/catalog';

export function HomeScreen() {
  const { currency, cycleCurrency, openGrain, goBrowse, goGoals, money } = useApp();
  const featured = RICE.slice(0, 3);

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <View style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.eyebrow}>Tamil Nadu · heirloom certified</Text>
          <Text style={styles.h1}>Grains with{'\n'}a lineage.</Text>
        </View>
        <Pressable onPress={cycleCurrency} style={styles.currencyBtn}>
          <Text style={styles.currencyLabel}>{currency.label}</Text>
        </Pressable>
      </View>

      <View style={styles.searchBar}>
        <View style={styles.searchDot} />
        <Text style={styles.searchPlaceholder}>Search 28 grains, flours and blends</Text>
      </View>

      <SectionLabel style={styles.mt30}>Shop by nutrition goal</SectionLabel>
      <View style={styles.chipRow}>
        {GOAL_CHIPS.map((g) => (
          <Chip key={g.label} label={g.label} onPress={goGoals} />
        ))}
      </View>

      <View style={[styles.rowBetween, styles.mt34]}>
        <SectionLabel>Heritage rice · 8 cultivars</SectionLabel>
        <Pressable onPress={() => goBrowse('Rice')}>
          <Text style={styles.link}>All grains →</Text>
        </Pressable>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.mt14}>
        {featured.map((r) => (
          <Pressable key={r.id} onPress={() => openGrain(r.id)} style={styles.featureCard}>
            <PlaceholderShot caption={r.shot} style={styles.featureShot} />
            <Text style={styles.featureEra}>{r.era}</Text>
            <Text style={styles.featureName}>{r.name}</Text>
            <Text style={styles.featureTamil} numberOfLines={1}>{r.tamil}</Text>
            <Text style={styles.featurePrice}>{money(r.base)} · 1 kg</Text>
          </Pressable>
        ))}
      </ScrollView>

      <SectionLabel style={styles.mt36}>Every grain, four ways</SectionLabel>
      <View style={styles.formsGrid}>
        {GRAIN_FORMS.map((f) => (
          <View key={f.name} style={styles.formCell}>
            <Text style={styles.formName}>{f.name}</Text>
            <Text style={styles.formNote}>{f.note}</Text>
          </View>
        ))}
      </View>

      <View style={styles.boxCard}>
        <Divider heavy />
        <Text style={styles.boxTitle}>The monthly grain box</Text>
        <Text style={styles.boxNote}>
          Three grains, milled to order the week they ship. Change or pause any month.
        </Text>
        <PrimaryButton label="Build my box from a goal" onPress={goGoals} style={styles.mt16} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },
  content: { padding: 24, paddingTop: 8, paddingBottom: 30 },
  headerRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  eyebrow: {
    fontFamily: fonts.serifMedium, fontSize: 10, letterSpacing: 1.8,
    textTransform: 'uppercase', color: colors.faint,
  },
  h1: {
    fontFamily: fonts.serifBold, fontSize: 32, fontWeight: '700', lineHeight: 34, marginTop: 6, color: colors.ink,
  },
  currencyBtn: {
    borderWidth: 1, borderColor: colors.hairline, backgroundColor: colors.paper,
    borderRadius: 2, paddingHorizontal: 10, paddingVertical: 7,
  },
  currencyLabel: { fontFamily: fonts.serifMedium, fontSize: 12, color: colors.green },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 22,
    borderWidth: 1, borderColor: colors.hairline, borderRadius: 2, padding: 12,
    backgroundColor: colors.fieldBg,
  },
  searchDot: {
    width: 9, height: 9, borderRadius: 5, borderWidth: 1.5, borderColor: colors.muted,
  },
  searchPlaceholder: { fontFamily: fonts.serif, fontSize: 14, color: colors.faint },
  mt30: { marginTop: 30 },
  mt34: { marginTop: 34 },
  mt36: { marginTop: 36 },
  mt14: { marginTop: 14 },
  mt16: { marginTop: 16 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  rowBetween: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  link: { fontFamily: fonts.serif, fontSize: 12.5, color: colors.green },
  featureCard: { width: 186, marginRight: 16 },
  featureShot: { height: 150, borderRadius: 2 },
  featureEra: {
    fontFamily: fonts.serifMedium, fontSize: 9.5, letterSpacing: 1.4,
    textTransform: 'uppercase', color: colors.gold, marginTop: 11,
  },
  featureName: {
    fontFamily: fonts.serifMedium, fontSize: 19, fontWeight: '600', lineHeight: 22, marginTop: 4, color: colors.ink,
  },
  featureTamil: { fontFamily: fonts.serifItalic, fontStyle: 'italic', fontSize: 13, color: colors.muted, marginTop: 3 },
  featurePrice: { fontFamily: fonts.serif, fontSize: 13, color: colors.inkSoft, marginTop: 8 },
  formsGrid: {
    flexDirection: 'row', flexWrap: 'wrap', marginTop: 12,
    borderWidth: 1, borderColor: colors.hairline, gap: 1, backgroundColor: colors.hairline,
  },
  formCell: { width: '49.7%', backgroundColor: colors.paper, padding: 13 },
  formName: { fontFamily: fonts.serifMedium, fontSize: 15, fontWeight: '600', color: colors.ink },
  formNote: { fontFamily: fonts.serif, fontSize: 12.5, lineHeight: 17, color: colors.muted, marginTop: 4 },
  boxCard: { marginTop: 34, paddingTop: 16 },
  boxTitle: { fontFamily: fonts.serifBold, fontSize: 23, fontWeight: '700', color: colors.ink, marginTop: 16 },
  boxNote: { fontFamily: fonts.serif, fontSize: 14, lineHeight: 20, color: colors.inkSoft, marginTop: 8 },
});
