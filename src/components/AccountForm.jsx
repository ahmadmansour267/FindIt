import { router, useLocalSearchParams } from "expo-router";
import { useContext, useState } from "react";
import { Text } from "react-native";
import AppButton from "./AppButton";
import AppScreen from "./AppScreen";
import AppTextInput from "./AppTextInput";
import { screenStyles as styles } from "./screenStyles";
import { SessionContext } from "../data/SessionContext";
import { loginSchema } from "../data/validation";
import { request } from "../data/api";

export default function AccountForm({ registering = false }) {
  const { signIn } = useContext(SessionContext);
  const { created } = useLocalSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit() {
    if (busy) return;
    const input = loginSchema.safeParse({
      email: email.trim().toLowerCase(),
      password,
    });
    if (!input.success) return setError(input.error.issues[0].message);
    setError("");
    setBusy(true);
    try {
      const result = await request(
        registering ? "/auth/register" : "/auth/login",
        "POST",
        input.data,
      );
      if (registering)
        router.dismissTo({ pathname: "/login", params: { created: "yes" } });
      else signIn(result);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <AppScreen centered>
      <Text style={styles.heading}>
        {registering ? "Create your account" : "Welcome to FindIt"}
      </Text>
      <Text style={styles.subtitle}>
        {registering
          ? "Use your email and a password of at least 8 characters."
          : "Sign in to browse and report campus items."}
      </Text>
      {!registering && created === "yes" && !error && (
        <Text style={styles.notice}>Account created. Log in to continue.</Text>
      )}
      <AppTextInput
        label="Email"
        placeholder="Enter your email address"
        value={email}
        onChangeText={setEmail}
        editable={!busy}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />
      <AppTextInput
        label="Password"
        placeholder="Enter your password"
        value={password}
        onChangeText={setPassword}
        editable={!busy}
        secureTextEntry
        autoCapitalize="none"
        onSubmitEditing={submit}
      />
      {!!error && (
        <Text accessibilityRole="alert" style={styles.error}>
          {error}
        </Text>
      )}
      <AppButton
        busy={busy}
        text={busy ? "Please wait…" : registering ? "Register" : "Log In"}
        onPress={submit}
      />
      <AppButton
        secondary
        disabled={busy}
        text={registering ? "Back to Login" : "Create Account"}
        onPress={() =>
          registering ? router.dismissTo("/login") : router.push("/register")
        }
      />
    </AppScreen>
  );
}
