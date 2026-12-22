import { router, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import AppButton from "../components/AppButton";
import AppScreen from "../components/AppScreen";
import ReportsStatus from "../components/ReportsStatus";
import { screenStyles } from "../components/screenStyles";
import { useReports } from "../data/ReportsContext";

export default function ItemDetailsScreen() {
  const { id, notice } = useLocalSearchParams();
  const { user, reports, loading, loadError } = useReports();
  const report = reports.find((item) => item.id === id);

  function openEdit() {
    router.setParams({ notice: "" });
    router.push({ pathname: "/edit", params: { id } });
  }

  return (
    <AppScreen>
      <ReportsStatus />
      {!loading &&
        !loadError &&
        (report ? (
          <>
            <Text accessibilityRole="header" style={screenStyles.heading}>
              {report.name}
            </Text>
            <Text style={screenStyles.subtitle}>
              {report.status} · {report.category}
            </Text>
            {notice === "updated" && (
              <Text accessibilityRole="alert" style={screenStyles.notice}>
                Report updated.
              </Text>
            )}
            <View style={screenStyles.card}>
              <Text style={screenStyles.cardTitle}>Description</Text>
              <Text selectable style={screenStyles.body}>
                {report.description}
              </Text>
            </View>
            <View style={screenStyles.card}>
              <Text style={screenStyles.cardTitle}>Campus location</Text>
              <Text selectable style={screenStyles.body}>
                {report.location}
              </Text>
            </View>
            <View style={screenStyles.card}>
              <Text style={screenStyles.cardTitle}>Contact information</Text>
              <Text selectable style={screenStyles.body}>
                {report.contact}
              </Text>
            </View>
            {report.ownerId === user?.id && (
              <AppButton text="Edit Report" onPress={openEdit} />
            )}
          </>
        ) : (
          <Text accessibilityRole="alert" style={screenStyles.error}>
            This report is no longer available.
          </Text>
        ))}
      <AppButton
        text="Back to Reports"
        secondary
        onPress={() => router.dismissTo("/home")}
      />
    </AppScreen>
  );
}
