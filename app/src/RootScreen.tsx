import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from './state/AppState';
import { colors } from './theme/theme';
import { TabBar } from './components/TabBar';
import { HomeScreen } from './screens/HomeScreen';
import { BrowseScreen } from './screens/BrowseScreen';
import { GrainScreen } from './screens/GrainScreen';
import { GoalsScreen } from './screens/GoalsScreen';
import { OrdersScreen } from './screens/OrdersScreen';

export function RootScreen() {
  const { screen } = useApp();

  return (
    <SafeAreaView style={styles.root} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.paper} />
      <View style={styles.body}>
        {screen === 'home' && <HomeScreen />}
        {screen === 'browse' && <BrowseScreen />}
        {screen === 'grain' && <GrainScreen />}
        {screen === 'goals' && <GoalsScreen />}
        {screen === 'orders' && <OrdersScreen />}
      </View>
      <TabBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },
  body: { flex: 1 },
});
