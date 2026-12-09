import { Pressable, StyleSheet, Text, View } from "react-native";
import { screenStyles } from "./screenStyles";

export default function ReportItem({ report, onOpen }) {
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={report.name + ", " + report.status}
            onPress={() => onOpen(report)}
            style={({ pressed }) => [screenStyles.card, pressed && styles.pressed]}>
            <View style={styles.topRow}>
                <Text style={[screenStyles.cardTitle, styles.title]}>{report.name}</Text>
                <Text style={[styles.badge, report.status === "Found" && styles.found]}>{report.status}</Text>
            </View>
            <Text style={screenStyles.body}>{report.category}</Text>
            <Text style={screenStyles.body}>{report.location}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    topRow: { flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", gap: 10 },
    title: { flex: 1 },
    badge: {
        backgroundColor: "#F6E5D6", color: "#7C431E", borderRadius: 8,
        paddingVertical: 4, paddingHorizontal: 8, fontSize: 13, fontWeight: "700"
    },
    found: { backgroundColor: "#E3F0E7", color: "#285548" },
    pressed: { backgroundColor: "#EAF0EB" }
});
