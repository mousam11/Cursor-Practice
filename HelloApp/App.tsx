/**
 * Hello World — React Native CLI
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {StatusBar, StyleSheet, Text, useColorScheme, View} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <HelloWorld />
    </SafeAreaProvider>
  );
}

function HelloWorld() {
  const insets = useSafeAreaInsets();
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <View
      style={[
        styles.container,
        isDarkMode ? styles.containerDark : styles.containerLight,
        {paddingTop: insets.top},
      ]}>
      <Text
        testID="hello-text"
        style={[styles.title, isDarkMode ? styles.textDark : styles.textLight]}>
        Hello World
      </Text>
      <Text
        style={[
          styles.subtitle,
          isDarkMode ? styles.subtitleDark : styles.subtitleLight,
        ]}>
        React Native CLI
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerDark: {
    backgroundColor: '#0f172a',
  },
  containerLight: {
    backgroundColor: '#f8fafc',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
  },
  textDark: {
    color: '#f8fafc',
  },
  textLight: {
    color: '#0f172a',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
  },
  subtitleDark: {
    color: '#94a3b8',
  },
  subtitleLight: {
    color: '#475569',
  },
});

export default App;
