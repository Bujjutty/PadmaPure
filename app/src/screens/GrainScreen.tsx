import React from 'react';
import {
  Pressable, ScrollView, StyleSheet, Text, View,
} from 'react-native';
import { useApp } from '../state/AppState';
import { colors, fonts } from '../theme/theme';
import { Divider, PrimaryButton, SectionLabel } from '../components/UI';
import { PlaceholderShot } from '../components/PlaceholderShot';
import { FORM_MULT, SIZE_MULT, SUBSCRIPTION_DISCOUNT_PCT } from '../data/catalog';

export function GrainScreen() {
  const {
    grain, back, form, size, sub, setForm, setSize, toggleSub,
    price, addToCart, added, money,
  } = useApp();

  return (
    <ScrollView style={styles.root}>
      <View>
        <PlaceholderShot caption={grain.shot} style={styles.hero} showCaption={false} />
        <View style={styles.heroBar}>
          <Text style={styles.heroCaption} numberOfLines={1}>{grain.shot}</Text>
          <Pressable onPress={back} style={styles.backBtn}>
            <Text style={styles.backLabel}>← Back</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.era}>{grain.era}</Text>
        <Text style={styles.name}>{grain.name}</Text>
        <Text style={styles.tamil}>{grain.tamil}</Text>

        <View style={styles.statsRow}>
          <Divider heavy />
          <View style={styles.statsInner}>
            {grain.stats.map((s) => (
              <View key={s.k} style={{ marginRight: 18 }}>
                <Text style={styles.statValue}>{s.v}</Text>
                <Text style={styles.statKey}>{s.k}</Text>
              </View>
            ))}
          </View>
          <Divider />
        </View>

        <SectionLabel style={styles.mt24}>The lineage</SectionLabel>
        <Text style={styles.story}>{grain.story}</Text>
        <View style={styles.lineageList}>
          {grain.lineage.map((l) => (
            <View key={l.k} style={styles.lineageRow}>
              <Text style={styles.lineageK}>{l.k}</Text>
              <Text style={styles.lineageV}>{l.v}</Text>
            </View>
          ))}
        </View>

        <SectionLabel style={styles.mt28}>Nutrition per 100 g, cooked</SectionLabel>
        <View style={styles.mt10}>
          {grain.nutrition.map((n) => (
            <View key={n.k} style={styles.nutritionRow}>
              <Text style={styles.nutritionK}>{n.k}</Text>
              <Text style={styles.nutritionV}>{n.v}</Text>
            </View>
          ))}
        </View>

        <SectionLabel style={styles.mt26}>Choose the form</SectionLabel>
        <View style={styles.optionRow}>
          {Object.keys(FORM_MULT).map((name) => {
            const active = form === name;
            return (
              <Pressable
                key={name}
                onPress={() => setForm(name)}
                style={[styles.optionBtn, active && styles.optionBtnActive]}
              >
                <Text style={[styles.optionLabel, active && styles.optionLabelActive]}>{name}</Text>
              </Pressable>
            );
          })}
        </View>

        <View style={[styles.optionRow, styles.mt12]}>
          {Object.keys(SIZE_MULT).map((name) => {
            const active = size === name;
            return (
              <Pressable
                key={name}
                onPress={() => setSize(name)}
                style={[styles.optionBtn, styles.sizeBtn, active && styles.optionBtnActive]}
              >
                <Text style={[styles.optionLabel, active && styles.optionLabelActive]}>{name}</Text>
              </Pressable>
            );
          })}
        </View>

        <Pressable
          onPress={toggleSub}
          style={[styles.subCard, sub && styles.subCardActive]}
        >
          <View style={[styles.subDot, sub && styles.subDotActive]} />
          <View style={{ flex: 1 }}>
            <Text style={styles.subLabel}>Subscribe monthly · save {SUBSCRIPTION_DISCOUNT_PCT}%</Text>
            <Text style={styles.subNote}>Stone-milled the week it ships. Pause anytime.</Text>
          </View>
        </Pressable>

        <View style={styles.buyRow}>
          <Divider heavy style={styles.buyDivider} />
          <View style={styles.buyInner}>
            <View>
              <Text style={styles.price}>{money(price)}</Text>
              <Text style={styles.priceNote}>{form} · {size}{sub ? ' · monthly' : ''}</Text>
            </View>
            <PrimaryButton
              label={added ? 'Added ✓' : 'Add to cart'}
              onPress={addToCart}
              style={styles.buyBtn}
            />
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },
  hero: { height: 250 },
  heroBar: {
    position: 'absolute', bottom: 14, left: 24, right: 24,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end',
  },
  heroCaption: { fontFamily: fonts.serif, fontSize: 9.5, color: colors.muted, flex: 1, marginRight: 12 },
  backBtn: {
    borderWidth: 1, borderColor: colors.ink, backgroundColor: colors.paper,
    borderRadius: 2, paddingHorizontal: 11, paddingVertical: 7,
  },
  backLabel: { fontFamily: fonts.serif, fontSize: 12, color: colors.ink },
  content: { padding: 24, paddingTop: 24 },
  era: {
    fontFamily: fonts.serifMedium, fontSize: 10, letterSpacing: 1.6,
    textTransform: 'uppercase', color: colors.gold,
  },
  name: { fontFamily: fonts.serifBold, fontSize: 34, fontWeight: '700', lineHeight: 36, color: colors.ink, marginTop: 7 },
  tamil: { fontFamily: fonts.serifItalic, fontStyle: 'italic', fontSize: 17, color: colors.muted, marginTop: 5 },
  statsRow: { marginTop: 22 },
  statsInner: { flexDirection: 'row', paddingVertical: 14 },
  statValue: { fontFamily: fonts.serifBold, fontSize: 20, fontWeight: '700', color: colors.green },
  statKey: {
    fontFamily: fonts.serif, fontSize: 10, letterSpacing: 1.2,
    textTransform: 'uppercase', color: colors.faint, marginTop: 3,
  },
  mt24: { marginTop: 24 },
  mt26: { marginTop: 26 },
  mt28: { marginTop: 28 },
  mt10: { marginTop: 10 },
  mt12: { marginTop: 12 },
  story: { fontFamily: fonts.serif, fontSize: 16, lineHeight: 26, color: colors.ink, marginTop: 10 },
  lineageList: { marginTop: 14, gap: 9 },
  lineageRow: { flexDirection: 'row', gap: 14, alignItems: 'baseline' },
  lineageK: {
    width: 74, fontFamily: fonts.serifMedium, fontSize: 11, letterSpacing: 1,
    textTransform: 'uppercase', color: colors.gold,
  },
  lineageV: { flex: 1, fontFamily: fonts.serif, fontSize: 14.5, lineHeight: 20, color: colors.inkSoft },
  nutritionRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline',
    paddingVertical: 9, borderBottomWidth: StyleSheet.hairlineWidth * 1.5, borderBottomColor: colors.hairlineSoft,
  },
  nutritionK: { fontFamily: fonts.serif, fontSize: 14.5, color: colors.ink },
  nutritionV: { fontFamily: fonts.serifMedium, fontSize: 14.5, fontWeight: '600', color: colors.ink },
  optionRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 11 },
  optionBtn: {
    borderWidth: 1, borderColor: colors.hairline, backgroundColor: colors.fieldBg,
    borderRadius: 2, paddingHorizontal: 13, paddingVertical: 10, minHeight: 44, justifyContent: 'center',
  },
  sizeBtn: { flex: 1 },
  optionBtnActive: { borderColor: colors.green, backgroundColor: colors.greenTint },
  optionLabel: { fontFamily: fonts.serif, fontSize: 13.5, color: colors.inkSoft, textAlign: 'center' },
  optionLabelActive: { color: colors.greenDark },
  subCard: {
    marginTop: 16, flexDirection: 'row', gap: 12, alignItems: 'flex-start',
    borderWidth: 1, borderColor: colors.hairline, backgroundColor: colors.fieldBg,
    padding: 13, borderRadius: 2,
  },
  subCardActive: { borderColor: colors.green, backgroundColor: colors.greenTint },
  subDot: {
    width: 18, height: 18, borderRadius: 2, borderWidth: 1.5, borderColor: colors.green, marginTop: 2,
  },
  subDotActive: { backgroundColor: colors.green },
  subLabel: { fontFamily: fonts.serifMedium, fontSize: 14.5, fontWeight: '600', color: colors.ink },
  subNote: { fontFamily: fonts.serif, fontSize: 12.5, color: colors.muted, marginTop: 3 },
  buyRow: { marginTop: 22 },
  buyDivider: { marginBottom: 16 },
  buyInner: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 14 },
  price: { fontFamily: fonts.serifBold, fontSize: 26, fontWeight: '700', color: colors.ink },
  priceNote: { fontFamily: fonts.serif, fontSize: 12, color: colors.muted, marginTop: 2 },
  buyBtn: { flex: 1 },
});
