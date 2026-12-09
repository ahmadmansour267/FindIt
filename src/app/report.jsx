import { router } from "expo-router";
import { useState } from "react";
import { Text } from "react-native";
import AppButton from "../components/AppButton";
import AppScreen from "../components/AppScreen";
import ReportForm from "../components/ReportForm";
import ReportsStatus from "../components/ReportsStatus";
import { screenStyles } from "../components/screenStyles";
import { useReports } from "../data/ReportsContext";

export default function ReportItemScreen() {
    const { addReport, loading, loadError } = useReports();
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    async function submitReport(values) {
        setSaving(true);
        setError("");
        const saved = await addReport(values);
        setSaving(false);
        if (saved) {
            router.dismissTo({ pathname: "/home", params: { notice: "added" } });
        } else {
            setError("Could not save the report. Please try again.");
        }
    }

    return (
        <AppScreen>
            <Text accessibilityRole="header" style={screenStyles.heading}>New report</Text>
            <Text style={screenStyles.subtitle}>Enter what you lost or found and where it happened.</Text>
            <ReportsStatus />
            {!loading && !loadError && (
                <ReportForm onSave={submitReport} saving={saving} disabled={false} actionError={error} buttonText="Save Report" />
            )}
            <AppButton text="Cancel" secondary disabled={saving} onPress={() => router.dismissTo("/home")} />
        </AppScreen>
    );
}
