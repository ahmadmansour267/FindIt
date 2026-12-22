import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";
import AppButton from "../components/AppButton";
import AppScreen from "../components/AppScreen";
import ReportForm from "../components/ReportForm";
import ReportsStatus from "../components/ReportsStatus";
import { screenStyles } from "../components/screenStyles";
import { useReports } from "../data/ReportsContext";

export default function EditReportScreen() {
  const { id } = useLocalSearchParams();
  const { user, reports, editReport, deleteReport, loading, loadError } =
    useReports();
  const report = reports.find(
    (item) => item.id === id && item.ownerId === user?.id,
  );
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState("");

  async function saveChanges(values) {
    setSaving(true);
    setError("");
    const failure = await editReport(id, values);
    setSaving(false);
    if (!failure) {
      router.dismissTo({
        pathname: "/details",
        params: { id, notice: "updated" },
      });
    } else {
      setError(failure);
    }
  }

  async function removeReport() {
    setDeleting(true);
    setError("");
    const failure = await deleteReport(id);
    setDeleting(false);
    if (!failure) {
      router.dismissTo({ pathname: "/home", params: { notice: "deleted" } });
    } else {
      setError(failure);
    }
  }

  function goBack() {
    if (report) {
      router.dismissTo({ pathname: "/details", params: { id } });
    } else {
      router.dismissTo("/home");
    }
  }

  return (
    <AppScreen>
      <Text accessibilityRole="header" style={screenStyles.heading}>
        Edit report
      </Text>
      <ReportsStatus />
      {!loading && !loadError && !report && (
        <Text accessibilityRole="alert" style={screenStyles.error}>
          This report is no longer available.
        </Text>
      )}
      {report && (
        <>
          <ReportForm
            key={report.id}
            initialReport={report}
            onSave={saveChanges}
            saving={saving}
            disabled={confirmDelete || deleting}
            actionError={confirmDelete ? "" : error}
            buttonText="Save Changes"
          />
          {confirmDelete ? (
            <View style={screenStyles.card}>
              <Text accessibilityRole="alert" style={screenStyles.cardTitle}>
                Delete this report?
              </Text>
              <Text style={screenStyles.body}>
                {report.name} will be removed from your reports.
              </Text>
              {!!error && (
                <Text accessibilityRole="alert" style={screenStyles.error}>
                  {error}
                </Text>
              )}
              <AppButton
                text={deleting ? "Deleting report…" : "Yes, Delete Report"}
                danger
                busy={deleting}
                onPress={removeReport}
              />
              <AppButton
                text="Keep Report"
                secondary
                disabled={deleting}
                onPress={() => {
                  setConfirmDelete(false);
                  setError("");
                }}
              />
            </View>
          ) : (
            <AppButton
              text="Delete Report"
              danger
              disabled={saving}
              onPress={() => {
                setError("");
                setConfirmDelete(true);
              }}
            />
          )}
        </>
      )}
      <AppButton
        text="Cancel"
        secondary
        disabled={saving || deleting}
        onPress={goBack}
      />
    </AppScreen>
  );
}
