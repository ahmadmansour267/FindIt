import { useContext, useState } from "react";
import { Text, View } from "react-native";
import AppButton from "../components/AppButton";
import AppScreen from "../components/AppScreen";
import AppTextInput from "../components/AppTextInput";
import { screenStyles } from "../components/screenStyles";
import { SessionContext } from "../data/SessionContext";
import { loginSchema } from "../data/validation";

const mockEmail = "student@example.com";
const mockPassword = "password2026";

export default function LoginScreen() {
    const { setSession } = useContext(SessionContext);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    function handleLogin() {
        const result = loginSchema.safeParse({ email: email.trim().toLowerCase(), password });
        if (!result.success) {
            setError(result.error.issues[0].message);
            return;
        }
        if (result.data.email !== mockEmail || result.data.password !== mockPassword) {
            setError("Email or password is incorrect.");
            return;
        }
        setSession("signedIn");
    }

    return (
        <AppScreen centered>
            <Text accessibilityRole="header" style={screenStyles.heading}>Welcome to FindIt</Text>
            <Text style={screenStyles.subtitle}>Sign in to browse and report campus items.</Text>
            <AppTextInput label="Email" placeholder="Enter your email address" value={email}
                onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none"
                autoComplete="email" autoCorrect={false} />
            <AppTextInput label="Password" placeholder="Enter your password" value={password}
                onChangeText={setPassword} onSubmitEditing={handleLogin} secureTextEntry
                autoCapitalize="none" autoComplete="current-password" />
            {!!error && <Text accessibilityRole="alert" style={screenStyles.error}>{error}</Text>}
            <AppButton text="Log In" onPress={handleLogin} />
            <View style={[screenStyles.card, { marginTop: 12 }]}>
                <Text style={screenStyles.cardTitle}>Demo account</Text>
                <Text selectable style={screenStyles.body}>{mockEmail}</Text>
                <Text selectable style={screenStyles.body}>{mockPassword}</Text>
            </View>
        </AppScreen>
    );
}
