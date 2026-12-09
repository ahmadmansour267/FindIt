import { StyleSheet } from "react-native";

export const screenStyles = StyleSheet.create({
    heading: { fontSize: 32, fontWeight: "800", color: "#203B35", marginBottom: 6 },
    subtitle: { fontSize: 16, lineHeight: 23, color: "#52675F", marginBottom: 18 },
    label: { fontSize: 15, fontWeight: "600", color: "#203B35" },
    error: { color: "#A03026", fontSize: 15, marginVertical: 6 },
    card: { backgroundColor: "#fff", borderColor: "#D7E0D8", borderWidth: 1, borderRadius: 14, padding: 16, marginBottom: 12 },
    cardTitle: { fontSize: 19, fontWeight: "700", color: "#203B35", marginBottom: 4 },
    body: { fontSize: 16, lineHeight: 23, color: "#52675F" },
    notice: {
        color: "#203B35", backgroundColor: "#E3F0E7", padding: 12,
        borderRadius: 10, marginVertical: 8, fontSize: 15
    }
});
