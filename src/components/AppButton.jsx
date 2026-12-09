import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";

export default function AppButton({ text, onPress, secondary = false, danger = false, disabled = false, busy = false }) {
    const unavailable = disabled || busy;
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: unavailable, busy }}
            disabled={unavailable}
            onPress={onPress}
            style={({ pressed }) => [
                styles.button,
                secondary && styles.secondary,
                danger && styles.danger,
                (pressed || unavailable) && styles.dimmed
            ]}>
            {busy && <ActivityIndicator color={secondary ? "#203B35" : "#fff"} />}
            <Text style={[styles.buttonText, secondary && styles.secondaryText]}>{text}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: "#285548", borderColor: "#285548", borderWidth: 1, padding: 12,
        borderRadius: 12, marginVertical: 6, minHeight: 48, flexDirection: "row",
        alignItems: "center", justifyContent: "center", gap: 8
    },
    secondary: { backgroundColor: "white", borderColor: "#A9BCAF" },
    danger: { backgroundColor: "#A03026", borderColor: "#A03026" },
    dimmed: { opacity: 0.7 },
    buttonText: { color: "white", fontSize: 16, fontWeight: "600", textAlign: "center", flexShrink: 1 },
    secondaryText: { color: "#203B35" }
});
