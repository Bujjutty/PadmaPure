import React, { createContext, useContext, useMemo, useState, useCallback } from 'react';
import {
  CURRENCIES, FORM_MULT, SIZE_MULT, RICE, Grain, Currency, SUBSCRIPTION_DISCOUNT_PCT,
} from '../data/catalog';

const SUBSCRIPTION_DISCOUNT_RATE = SUBSCRIPTION_DISCOUNT_PCT / 100;

export type Screen = 'home' | 'browse' | 'grain' | 'goals' | 'orders';

interface CartLine {
  grainId: string;
  form: string;
  size: string;
  sub: boolean;
  priceInr: number;
}

interface AppStateShape {
  screen: Screen;
  cat: string;
  grainId: string;
  form: string;
  size: string;
  sub: boolean;
  curIndex: number;
  cart: CartLine[];
  step: number;
  picks: string[];
  added: boolean;
}

interface AppContextValue extends AppStateShape {
  currency: Currency;
  cartCount: number;
  grain: Grain;
  price: number;
  goTo: (screen: Screen) => void;
  goBrowse: (cat?: string) => void;
  goGoals: () => void;
  openGrain: (id: string) => void;
  back: () => void;
  cycleCurrency: () => void;
  money: (inr: number) => string;
  setCat: (cat: string) => void;
  setForm: (form: string) => void;
  setSize: (size: string) => void;
  toggleSub: () => void;
  addToCart: () => void;
  quizPick: (k: string) => void;
  quizBack: () => void;
  quizRestart: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const initialState: AppStateShape = {
  screen: 'home',
  cat: 'Rice',
  grainId: 'kavuni',
  form: 'Whole grain',
  size: '1 kg',
  sub: false,
  curIndex: 0,
  cart: [],
  step: 0,
  picks: [],
  added: false,
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppStateShape>(initialState);

  const goTo = useCallback((screen: Screen) => {
    setState((s) => ({ ...s, screen, added: false }));
  }, []);

  const goBrowse = useCallback((cat?: string) => {
    setState((s) => ({ ...s, screen: 'browse', cat: cat ?? s.cat, added: false }));
  }, []);

  const goGoals = useCallback(() => {
    setState((s) => ({ ...s, screen: 'goals', step: 0, picks: [], added: false }));
  }, []);

  const openGrain = useCallback((id: string) => {
    setState((s) => ({
      ...s, screen: 'grain', grainId: id, form: 'Whole grain', size: '1 kg', sub: false, added: false,
    }));
  }, []);

  const back = useCallback(() => {
    setState((s) => ({ ...s, screen: 'browse', added: false }));
  }, []);

  const cycleCurrency = useCallback(() => {
    setState((s) => ({ ...s, curIndex: (s.curIndex + 1) % CURRENCIES.length }));
  }, []);

  const setCat = useCallback((cat: string) => {
    setState((s) => ({ ...s, cat }));
  }, []);

  const setForm = useCallback((form: string) => {
    setState((s) => ({ ...s, form, added: false }));
  }, []);

  const setSize = useCallback((size: string) => {
    setState((s) => ({ ...s, size, added: false }));
  }, []);

  const toggleSub = useCallback(() => {
    setState((s) => ({ ...s, sub: !s.sub, added: false }));
  }, []);

  const currency = CURRENCIES[state.curIndex % CURRENCIES.length];

  const money = useCallback((inr: number) => {
    const v = inr * currency.rate;
    if (currency.code === 'INR') return currency.sym + Math.round(v);
    return currency.sym + v.toFixed(2);
  }, [currency]);

  const grain = useMemo(
    () => RICE.find((r) => r.id === state.grainId) ?? RICE[0],
    [state.grainId],
  );

  const subRate = 1 - SUBSCRIPTION_DISCOUNT_RATE;
  const price = grain.base
    * (FORM_MULT[state.form] ?? 1)
    * (SIZE_MULT[state.size] ?? 1)
    * (state.sub ? subRate : 1);

  const addToCart = useCallback(() => {
    setState((s) => {
      const g = RICE.find((r) => r.id === s.grainId) ?? RICE[0];
      const p = g.base * (FORM_MULT[s.form] ?? 1) * (SIZE_MULT[s.size] ?? 1) * (s.sub ? subRate : 1);
      return {
        ...s,
        cart: [...s.cart, { grainId: s.grainId, form: s.form, size: s.size, sub: s.sub, priceInr: p }],
        added: true,
      };
    });
  }, [subRate]);

  const quizPick = useCallback((k: string) => {
    setState((s) => ({ ...s, picks: [...s.picks.slice(0, s.step), k], step: s.step + 1 }));
  }, []);

  const quizBack = useCallback(() => {
    setState((s) => ({ ...s, step: Math.max(0, s.step - 1) }));
  }, []);

  const quizRestart = useCallback(() => {
    setState((s) => ({ ...s, step: 0, picks: [] }));
  }, []);

  const value: AppContextValue = {
    ...state,
    currency,
    cartCount: state.cart.length,
    grain,
    price,
    goTo,
    goBrowse,
    goGoals,
    openGrain,
    back,
    cycleCurrency,
    money,
    setCat,
    setForm,
    setSize,
    toggleSub,
    addToCart,
    quizPick,
    quizBack,
    quizRestart,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
