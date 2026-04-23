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

export default function RegisterScreen({ navigation }: Props) {
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  async function onRegister() {
    if (!navigator.onLine) {
      Alert.alert(
        "Offline",
        "You appear to be offline — registration needs storage access. Try again connected.",
      );
      return;
    }
    setBusy(true);
    try {
      await register(name.trim(), email.trim(), password);
      // success -> RootNavigator will switch to Main
    } catch (e: any) {
      console.error("Registration failed:", e);
      Alert.alert("Registration failed", e?.message || JSON.stringify(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create account</Text>
      <TextInput
        placeholder="Name"
        placeholderTextColor="#7B88B3"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />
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
      <TouchableOpacity
        style={styles.button}
        onPress={onRegister}
        disabled={busy}
      >
        <Text style={styles.buttonText}>
          {busy ? "Creating..." : "Create account"}
        </Text>
      </TouchableOpacity>

      <View style={styles.row}>
        <Text style={styles.small}>Have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate("Login")}>
          <Text style={styles.link}> Sign in</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const express = require("express");
const cors = require("cors");
const app = express();

// allow all origins (dev). For production restrict to your client origin.
app.use(cors({ origin: true, credentials: true }));

app.use(express.json());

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

app.listen(5000);
