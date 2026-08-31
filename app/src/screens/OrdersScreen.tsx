import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../state/AppState';
import { colors, fonts } from '../theme/theme';
import { Divider, SectionLabel } from '../components/UI';
import { ORDER_ITEMS, ORDER_TRACK } from '../data/catalog';

const DOT_COLOR = { done: colors.green, active: colors.green, upcoming: colors.paper };
const RING_COLOR = { done: colors.green, active: colors.green, upcoming: colors.hairline };
const LINE_COLOR = { done: colors.green, active: colors.hairline, upcoming: 'transparent' };
const NAME_COLOR = { done: colors.ink, active: colors.ink, upcoming: colors.faint };

export function OrdersScreen() {
  const { currency, money } = useApp();

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Order 4471</Text>
      <Text style={styles.subtitle}>3 items · milled 29 Aug · Chennai → Toronto</Text>

      <View style={styles.trackWrap}>
        <Divider heavy />
        <View style={styles.mt20}>
          {ORDER_TRACK.map((t, i) => (
            <View key={t.name} style={styles.trackRow}>
              <View style={styles.trackRail}>
                <View style={[styles.dot, { backgroundColor: DOT_COLOR[t.state], borderColor: RING_COLOR[t.state] }]} />
                {i < ORDER_TRACK.length - 1 && (
                  <View style={[styles.line, { backgroundColor: LINE_COLOR[t.state] }]} />
                )}
              </View>
              <View style={styles.trackBody}>
                <Text style={[styles.trackName, { color: NAME_COLOR[t.state] }]}>{t.name}</Text>
                <Text style={styles.trackWhen}>{t.when}</Text>
                {!!t.detail && <Text style={styles.trackDetail}>{t.detail}</Text>}
              </View>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.shipment}>
        <SectionLabel>In this shipment</SectionLabel>
        {ORDER_ITEMS.map((item) => (
          <View key={item.name} style={styles.itemRow}>
            <View>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemForm}>{item.form}</Text>
            </View>
            <Text style={styles.itemPrice}>{money(item.priceInr)}</Text>
          </View>
        ))}
        <Text style={styles.currencyNote}>Priced in {currency.code}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },
  content: { padding: 24, paddingTop: 8, paddingBottom: 30 },
  title: { fontFamily: fonts.serifBold, fontSize: 28, fontWeight: '700', color: colors.ink },
  subtitle: { fontFamily: fonts.serif, fontSize: 13.5, color: colors.muted, marginTop: 4 },
  trackWrap: { marginTop: 22 },
  mt20: { marginTop: 20 },
  trackRow: { flexDirection: 'row', gap: 16 },
  trackRail: { width: 14, alignItems: 'center' },
  dot: { width: 11, height: 11, borderRadius: 6, borderWidth: 1.5 },
  line: { flex: 1, width: 1, minHeight: 22, backgroundColor: colors.hairline },
  trackBody: { paddingBottom: 22, flex: 1 },
  trackName: { fontFamily: fonts.serifMedium, fontSize: 16.5, fontWeight: '600' },
  trackWhen: { fontFamily: fonts.serif, fontSize: 13, color: colors.muted, marginTop: 3 },
  trackDetail: { fontFamily: fonts.serif, fontSize: 13.5, lineHeight: 19, color: colors.inkSoft, marginTop: 6 },
  shipment: {
    marginTop: 6, paddingTop: 18, borderTopWidth: StyleSheet.hairlineWidth * 1.5, borderTopColor: colors.hairline,
  },
  itemRow: {
    flexDirection: 'row', justifyContent: 'space-between', gap: 12, paddingVertical: 11,
    borderBottomWidth: StyleSheet.hairlineWidth * 1.5, borderBottomColor: colors.hairlineSoft,
  },
  itemName: { fontFamily: fonts.serif, fontSize: 15, color: colors.ink },
  itemForm: { fontFamily: fonts.serif, fontSize: 12.5, color: colors.muted, marginTop: 2 },
  itemPrice: { fontFamily: fonts.serif, fontSize: 14, color: colors.ink },
  currencyNote: { fontFamily: fonts.serif, fontSize: 11.5, color: colors.faint, marginTop: 10 },
});
