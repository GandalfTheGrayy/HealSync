/**
 * Main entry point for the Health App
 */

import 'react-native-gesture-handler';
import {AppRegistry} from 'react-native';
import App from './App';
import {LogBox} from 'react-native';

// Silence non-critical warnings
LogBox.ignoreLogs([
  'Reanimated 2',
  'ViewPropTypes will be removed',
  '[react-native-gesture-handler]',
  'TurboModuleRegistry',
  '"health" has not been registered',
]);

// Register app component
AppRegistry.registerComponent('health', () => App);
