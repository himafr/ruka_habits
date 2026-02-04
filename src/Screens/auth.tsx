import { useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet } from "react-native";
import { Snackbar, useTheme } from "react-native-paper";
import Login from "../../src/components/Login";
const AuthScreen = () => {
  const [visible, setIsVisible] = useState<boolean>(false);
  const [snackText, setSnackText] = useState<string>("");
  const theme = useTheme();
  function showSnackbar() {
    setIsVisible(true);
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
        <Login 
        handleSnackText={setSnackText} 
        showSnackbar={showSnackbar}
        />
      <Snackbar
        style={{ backgroundColor: theme.colors.onSecondaryContainer }}
        visible={visible}
        action={{
          label: "close",
          onPress: () => {
            setIsVisible(false);
          },
        }}
        onDismiss={() => {
          setIsVisible(false);
        }}
      >
        {snackText}
      </Snackbar>
    </KeyboardAvoidingView>
  );
};
export default AuthScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
});
