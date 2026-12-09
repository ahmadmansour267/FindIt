import { StyleSheet, Text, TextInput } from "react-native";
import { screenStyles } from "./screenStyles";

export default function AppTextInput({ label, ...props }) {
    return (
        <>
            <Text style={screenStyles.label}>{label}</Text>
            <TextInput
                {...props}
                accessibilityLabel={label}
                placeholderTextColor="#61736B"
                style={[styles.input, props.multiline && styles.multiline]}
            />
        </>
    );
}

const styles = StyleSheet.create({
    input: {
        backgroundColor: "white", padding: 12, borderRadius: 10, borderWidth: 1,
        borderColor: "#A9BCAF", marginTop: 6, marginBottom: 12, minHeight: 48, fontSize: 16, color: "#203B35"
    },
    multiline: { minHeight: 92, textAlignVertical: "top" }
});
