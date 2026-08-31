import React, { useMemo } from 'react';
import {
  Pressable, ScrollView, StyleSheet, Text, View,
} from 'react-native';
import { useApp } from '../state/AppState';
import { colors, fonts } from '../theme/theme';
import { Tag } from '../components/UI';
import { PlaceholderShot } from '../components/PlaceholderShot';
import { RICE, CATEGORY_LABELS, CATEGORY_ORDER, Category } from '../data/catalog';

export function BrowseScreen() {
  const { cat, setCat, openGrain, currency, money } = useApp();
  const listed = useMemo(() => RICE.filter((r) => r.cat === cat), [cat]);

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Catalogue</Text>
      <Text style={styles.count}>
        {listed.length} products · {currency.code} pricing · ships worldwide
      </Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catRow}>
        {CATEGORY_ORDER.map((c: Category) => {
          const active = cat === c;
          return (
            <Pressable key={c} onPress={() => setCat(c)} style={styles.catBtn}>
              <Text style={[styles.catLabel, active && styles.catLabelActive]}>
                {CATEGORY_LABELS[c]}
              </Text>
              <View style={[styles.catRule, active && styles.catRuleActive]} />
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.list}>
        {listed.map((r) => (
          <Pressable key={r.id} onPress={() => openGrain(r.id)} style={styles.row}>
            <PlaceholderShot showCaption={false} style={styles.thumb} />
            <View style={{ flex: 1 }}>
              <View style={styles.rowTop}>
                <Text style={styles.rowName}>{r.name}</Text>
                <Text style={styles.rowPrice}>{money(r.base)}</Text>
              </View>
              <Text style={styles.rowNote} numberOfLines={1}>{r.note}</Text>
              <View style={styles.tagRow}>
                {r.tags.slice(0, 3).map((t) => <Tag key={t}>{t}</Tag>)}
              </View>
            </View>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },
  content: { paddingTop: 8, paddingBottom: 30 },
  title: { fontFamily: fonts.serifBold, fontSize: 28, fontWeight: '700', color: colors.ink, paddingHorizontal: 24 },
  count: { fontFamily: fonts.serif, fontSize: 13.5, color: colors.muted, marginTop: 4, paddingHorizontal: 24 },
  catRow: { marginTop: 18, paddingHorizontal: 24 },
  catBtn: { marginRight: 20, paddingVertical: 6, paddingBottom: 8 },
  catLabel: { fontFamily: fonts.serif, fontSize: 15, color: colors.faint },
  catLabelActive: { fontFamily: fonts.serifMedium, color: colors.ink, fontWeight: '600' },
  catRule: { height: 2, marginTop: 6, backgroundColor: 'transparent' },
  catRuleActive: { backgroundColor: colors.green },
  list: { marginTop: 6 },
  row: {
    flexDirection: 'row', gap: 14, paddingHorizontal: 24, paddingVertical: 18,
    borderBottomWidth: StyleSheet.hairlineWidth * 1.5, borderBottomColor: colors.hairlineSoft,
  },
  thumb: { width: 62, height: 62, borderRadius: 2 },
  rowTop: { flexDirection: 'row', justifyContent: 'space-between', gap: 10, alignItems: 'baseline' },
  rowName: { fontFamily: fonts.serifMedium, fontSize: 17, fontWeight: '600', color: colors.ink, flexShrink: 1 },
  rowPrice: { fontFamily: fonts.serif, fontSize: 13.5, color: colors.inkSoft },
  rowNote: { fontFamily: fonts.serifItalic, fontStyle: 'italic', fontSize: 12.5, color: colors.muted, marginTop: 2 },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 9 },
});
