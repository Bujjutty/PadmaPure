import React, { useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from '@expo-google-fonts/source-serif-4/useFonts';
import {
  SourceSerif4_400Regular,
  SourceSerif4_400Regular_Italic,
  SourceSerif4_600SemiBold,
  SourceSerif4_700Bold,
} from '@expo-google-fonts/source-serif-4';
import { AppProvider } from './src/state/AppState';
import { RootScreen } from './src/RootScreen';
import { colors } from './src/theme/theme';

export default function App() {
  const [fontsLoaded] = useFonts({
    SourceSerif4_400Regular,
    SourceSerif4_400Regular_Italic,
    SourceSerif4_600SemiBold,
    SourceSerif4_700Bold,
  });

  const onLayout = useCallback(() => {
    // No splash-screen dependency for this quick build — the paper-colored
    // root view is already an acceptable blank state pre-font-load.
  }, []);

  if (!fontsLoaded) {
    return <View style={styles.loading} onLayout={onLayout} />;
  }

  return (
    <SafeAreaProvider>
      <AppProvider>
        <RootScreen />
      </AppProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, backgroundColor: colors.canvasBg },
});
