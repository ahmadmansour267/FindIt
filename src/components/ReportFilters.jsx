import { Pressable, StyleSheet, Text, View } from "react-native";
import { screenStyles } from "./screenStyles";

export default function ReportFilters({ label, options, selected, onChange, disabled = false }) {
    return (
        <View style={styles.group}>
            <Text style={screenStyles.label}>{label}</Text>
            <View style={styles.options}>
                {options.map((option) => (
                    <Pressable
                        key={option}
                        accessibilityRole="button"
                        accessibilityState={{ selected: selected === option, disabled }}
                        disabled={disabled}
                        onPress={() => onChange(option)}
                        style={[styles.option, selected === option && styles.selected]}>
                        <Text style={[styles.optionText, selected === option && styles.selectedText]}>{option}</Text>
                    </Pressable>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    group: { marginBottom: 12 },
    options: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginTop: 6 },
    option: {
        backgroundColor: "#fff", paddingHorizontal: 11, paddingVertical: 6, minHeight: 44,
        justifyContent: "center", borderRadius: 9, borderColor: "#A9BCAF", borderWidth: 1
    },
    selected: { backgroundColor: "#285548", borderColor: "#285548" },
    optionText: { color: "#203B35", fontSize: 14, fontWeight: "600" },
    selectedText: { color: "#fff" }
});
