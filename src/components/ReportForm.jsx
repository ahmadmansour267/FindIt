import { useState } from "react";
import { Text } from "react-native";
import { categories, statuses } from "../data/reports";
import { reportSchema } from "../data/validation";
import AppButton from "./AppButton";
import AppTextInput from "./AppTextInput";
import ReportFilters from "./ReportFilters";
import { screenStyles } from "./screenStyles";

const emptyReport = { name: "", status: "", category: "", description: "", location: "", contact: "" };

export default function ReportForm({ initialReport = emptyReport, onSave, saving, disabled, actionError, buttonText }) {
    const [report, setReport] = useState(initialReport);
    const [error, setError] = useState("");
    const editable = !disabled && !saving;

    function changeField(field, value) {
        setReport((currentReport) => ({ ...currentReport, [field]: value }));
        setError("");
    }

    function submitReport() {
        const result = reportSchema.safeParse(report);
        if (!result.success) {
            setError(result.error.issues[0].message);
            return;
        }
        setError("");
        onSave(result.data);
    }

    return (
        <>
            <AppTextInput label="Item name" placeholder="e.g. Blue water bottle" value={report.name}
                editable={editable} onChangeText={(value) => changeField("name", value)} />
            <ReportFilters label="Status" options={statuses} selected={report.status}
                disabled={!editable} onChange={(value) => changeField("status", value)} />
            <ReportFilters label="Category" options={categories} selected={report.category}
                disabled={!editable} onChange={(value) => changeField("category", value)} />
            <AppTextInput label="Description" placeholder="Describe the item" value={report.description}
                multiline editable={editable} onChangeText={(value) => changeField("description", value)} />
            <AppTextInput label="Campus location" placeholder="e.g. Mugar Building" value={report.location}
                editable={editable} onChangeText={(value) => changeField("location", value)} />
            <AppTextInput label="Contact email or phone" placeholder="e.g. student@example.com" value={report.contact}
                autoCapitalize="none" autoCorrect={false} editable={editable}
                onChangeText={(value) => changeField("contact", value)} />
            {!!(error || actionError) && <Text accessibilityRole="alert" style={screenStyles.error}>{error || actionError}</Text>}
            <AppButton text={saving ? "Saving report…" : buttonText} onPress={submitReport} disabled={disabled} busy={saving} />
        </>
    );
}
