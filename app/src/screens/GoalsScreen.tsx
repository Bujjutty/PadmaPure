import React from 'react';
import {
  Pressable, ScrollView, StyleSheet, Text, View,
} from 'react-native';
import { useApp } from '../state/AppState';
import { colors, fonts } from '../theme/theme';
import { Divider, PrimaryButton, SecondaryButton, SectionLabel } from '../components/UI';
import { QUIZ, RESULTS, RICE } from '../data/catalog';

export function GoalsScreen() {
  const {
    step, picks, quizPick, quizBack, quizRestart, addToCart, added, money,
  } = useApp();

  const done = step >= QUIZ.length;
  const q = QUIZ[step];

  if (!done) {
    return (
      <ScrollView style={styles.root} contentContainerStyle={styles.content}>
        <SectionLabel>{`Question 0${step + 1} of 03`}</SectionLabel>
        <Text style={styles.question}>{q.q}</Text>
        <Text style={styles.help}>{q.help}</Text>
        <View style={styles.optionsList}>
          {q.opts.map((o) => (
            <Pressable key={o.k} onPress={() => quizPick(o.k)} style={styles.optionBtn}>
              <Text style={styles.optionLabel}>{o.label}</Text>
            </Pressable>
          ))}
        </View>
        {step > 0 && (
          <Pressable onPress={quizBack} style={styles.prevBtn}>
            <Text style={styles.prevLabel}>← Previous</Text>
          </Pressable>
        )}
        <View style={styles.progressRow}>
          {QUIZ.map((_, i) => (
            <View key={i} style={[styles.progressBar, i <= step - 1 && styles.progressBarDone]} />
          ))}
        </View>
      </ScrollView>
    );
  }

  const resultKey = picks[1] || 'digestion';
  const result = RESULTS[resultKey] ?? RESULTS.digestion;
  const resultProduct = RICE.find((r) => r.id === result.id);
  const resultGrains = resultProduct ? (resultProduct.lineage[0]?.v ?? '').split(' · ') : [];

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <SectionLabel>Your blend</SectionLabel>
      <Text style={styles.question}>{resultProduct?.name}</Text>
      <Text style={styles.resultWhy}>{result.why}</Text>

      <View style={styles.mt20}>
        <Divider heavy />
        <SectionLabel style={styles.mt14}>Grains in this blend</SectionLabel>
        <View style={styles.grainChipsRow}>
          {resultGrains.map((g) => (
            <View key={g} style={styles.grainChip}>
              <Text style={styles.grainChipLabel}>{g}</Text>
            </View>
          ))}
        </View>
      </View>

      <SectionLabel style={styles.mt22}>Measured against your answers</SectionLabel>
      <View style={styles.mt10}>
        {result.metrics.map((m) => (
          <View key={m.k} style={styles.metricRow}>
            <View style={styles.metricTop}>
              <Text style={styles.metricK}>{m.k}</Text>
              <Text style={styles.metricV}>{m.v}</Text>
            </View>
            <View style={styles.metricTrack}>
              <View style={[styles.metricFill, { width: m.w as any }]} />
            </View>
          </View>
        ))}
      </View>

      <PrimaryButton
        label={`${added ? 'Added ✓' : 'Add blend'} · ${money(resultProduct?.base ?? 520)}`}
        onPress={addToCart}
        style={styles.mt22}
      />
      <SecondaryButton label="Start over" onPress={quizRestart} style={styles.mt10} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },
  content: { padding: 24, paddingTop: 8, paddingBottom: 30 },
  question: {
    fontFamily: fonts.serifBold, fontSize: 29, fontWeight: '700', lineHeight: 33, marginTop: 10, color: colors.ink,
  },
  help: { fontFamily: fonts.serif, fontSize: 14, color: colors.muted, marginTop: 8 },
  optionsList: { marginTop: 22, gap: 10 },
  optionBtn: {
    borderWidth: 1, borderColor: colors.hairline, backgroundColor: colors.fieldBg,
    borderRadius: 2, padding: 15, minHeight: 52, justifyContent: 'center',
  },
  optionLabel: { fontFamily: fonts.serif, fontSize: 16, color: colors.ink },
  prevBtn: { marginTop: 20, paddingVertical: 8 },
  prevLabel: { fontFamily: fonts.serif, fontSize: 13, color: colors.muted },
  progressRow: { flexDirection: 'row', gap: 5, marginTop: 24 },
  progressBar: { flex: 1, height: 3, backgroundColor: colors.hairlineSoft },
  progressBarDone: { backgroundColor: colors.green },
  resultWhy: { fontFamily: fonts.serif, fontSize: 15, lineHeight: 22, color: colors.inkSoft, marginTop: 10 },
  mt10: { marginTop: 10 },
  mt14: { marginTop: 14 },
  mt20: { marginTop: 20 },
  mt22: { marginTop: 22 },
  grainChipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginTop: 11 },
  grainChip: { backgroundColor: colors.greenTint, borderRadius: 2, paddingHorizontal: 10, paddingVertical: 6 },
  grainChipLabel: { fontFamily: fonts.serif, fontSize: 13, color: colors.greenDark },
  metricRow: { paddingVertical: 10, borderBottomWidth: StyleSheet.hairlineWidth * 1.5, borderBottomColor: colors.hairlineSoft },
  metricTop: { flexDirection: 'row', justifyContent: 'space-between' },
  metricK: { fontFamily: fonts.serif, fontSize: 14, color: colors.ink },
  metricV: { fontFamily: fonts.serifMedium, fontSize: 14, fontWeight: '600', color: colors.ink },
  metricTrack: { height: 3, backgroundColor: colors.hairlineSoft, marginTop: 7 },
  metricFill: { height: 3, backgroundColor: colors.green },
});
