/**
 * Bootstrap file to ensure proper component registration
 */

import App from './App';
import {AppRegistry} from 'react-native';
import {LogBox} from 'react-native';

// Silence non-critical warnings
LogBox.ignoreLogs([
  'Reanimated 2',
  'ViewPropTypes will be removed',
  '[react-native-gesture-handler]',
  'TurboModuleRegistry',
  '"health" has not been registered',
]);

// Register component with the correct name
AppRegistry.registerComponent('health', () => App);

// Export to ensure this file gets bundled
export default {
  initialized: true
}; 