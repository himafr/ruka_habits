import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { ActivityIndicator, Button, Text, TextInput } from "react-native-paper";
import { useAuth } from "../context/AuthContext";
const Login = ({ handleSnackText,showSnackbar }: {showSnackbar:()=>void,handleSnackText:(v:string)=>void}) => {
  const [name, setName] = useState<string>("");
  const { login, isLoading } = useAuth();
 async function handleLogin() {
    try{
    await  login({ name });
    }catch(e){
      if(e instanceof Error){
        handleSnackText(e.message)
      }else{
        handleSnackText("Something went wrong")
      }
      showSnackbar()
    }
  }
  return (
    <View style={styles.content}>
      <Text style={styles.title}>Welcome Back! </Text>
      <TextInput
        style={styles.input}
        mode="outlined"
        label="Name"
        placeholder="Your name"
        keyboardType="default"
        autoCapitalize="none"
        theme={{ roundness: 16 }}
        value={name}
        onChangeText={setName}
      />

      <Button style={styles.button} mode="contained" onPress={handleLogin}>
        {isLoading ? <ActivityIndicator color="white" /> : "Start "}
        
      </Button>
    </View>
  );
};
export default Login;

const styles = StyleSheet.create({
  content: {
    flex: 1,
    padding: 16,
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 24,
    textAlign: "center",
  },
  input: {
    marginBottom: 16,
  },
  button: {
    marginTop: 8,
    marginBottom: 16,
  },
});
