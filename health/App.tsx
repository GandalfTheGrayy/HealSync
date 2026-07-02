import React from "react";
import FirstScreenNavigator from "./Pages/FirstScreenNavigator";
import { UserProvider } from "./Pages/usercontext";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { StyleSheet } from "react-native";

const App = () => {
  return(
    <GestureHandlerRootView style={styles.container}>
      <UserProvider>
        <FirstScreenNavigator/>
      </UserProvider>
    </GestureHandlerRootView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
