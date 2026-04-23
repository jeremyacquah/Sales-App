import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import useAuth from "../../hooks/useAuth";

type Props = NativeStackScreenProps<any, any>;

export default function LoginScreen({ navigation }: Props) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  async function onLogin() {
    setBusy(true);
    try {
      await login(email.trim(), password);
      // RootNavigator will detect user and switch to Main
    } catch (e: any) {
      Alert.alert("Login failed", e.message || "Unknown error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome back</Text>
      <TextInput
        placeholder="Email"
        placeholderTextColor="#7B88B3"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Password"
        placeholderTextColor="#7B88B3"
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />
      <TouchableOpacity style={styles.button} onPress={onLogin} disabled={busy}>
        <Text style={styles.buttonText}>
          {busy ? "Signing in..." : "Sign in"}
        </Text>
      </TouchableOpacity>

      <View style={styles.row}>
        <Text style={styles.small}>No account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate("Register")}>
          <Text style={styles.link}> Create one</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0C1226",
    padding: 24,
    justifyContent: "center",
  },
  title: { color: "#FFF", fontSize: 28, fontWeight: "700", marginBottom: 24 },
  input: {
    backgroundColor: "#101A3B",
    color: "#E7ECFF",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#4C7CFF",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  buttonText: { color: "#fff", fontWeight: "700" },
  row: { flexDirection: "row", marginTop: 16, justifyContent: "center" },
  small: { color: "#99A6D3" },
  link: { color: "#7CA3FF", fontWeight: "700" },
});
