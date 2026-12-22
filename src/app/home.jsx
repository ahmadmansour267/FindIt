import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import AppButton from "../components/AppButton";
import AppScreen from "../components/AppScreen";
import AppTextInput from "../components/AppTextInput";
import ReportFilters from "../components/ReportFilters";
import ReportItem from "../components/ReportItem";
import ReportsStatus from "../components/ReportsStatus";
import { screenStyles } from "../components/screenStyles";
import { useReports } from "../data/ReportsContext";
import { categories, statuses } from "../data/reports";

export default function HomeScreen() {
  const { retryLoad, reports, loading, loadError } = useReports();
  const { notice } = useLocalSearchParams();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [category, setCategory] = useState("All categories");
  const visibleReports = reports.filter((report) => {
    return (
      report.name.toLowerCase().includes(search.trim().toLowerCase()) &&
      (status === "All statuses" || report.status === status) &&
      (category === "All categories" || report.category === category)
    );
  });

  function clearFilters() {
    setSearch("");
    setStatus("All statuses");
    setCategory("All categories");
  }

  function openReportForm() {
    clearFilters();
    router.setParams({ notice: "" });
    router.push("/report");
  }

  function openDetails(report) {
    router.setParams({ notice: "" });
    router.push({ pathname: "/details", params: { id: report.id } });
  }

  return (
    <AppScreen>
      <Text accessibilityRole="header" style={screenStyles.heading}>
        FindIt
      </Text>
      <Text style={screenStyles.subtitle}>
        Haigazian University · Lost &amp; Found
      </Text>
      <View style={styles.actions}>
        <View style={styles.reportAction}>
          <AppButton
            text="Report an Item"
            onPress={openReportForm}
            disabled={loading || !!loadError}
          />
        </View>
        <AppButton
          text="Settings"
          secondary
          onPress={() => router.push("/settings")}
        />
      </View>
      {notice === "added" && (
        <Text accessibilityRole="alert" style={screenStyles.notice}>
          Report added.
        </Text>
      )}
      {notice === "deleted" && (
        <Text accessibilityRole="alert" style={screenStyles.notice}>
          Report deleted.
        </Text>
      )}
      {!loading && !loadError && (
        <AppButton secondary text="Refresh reports" onPress={retryLoad} />
      )}
      <ReportsStatus />
      {!loading && !loadError && reports.length === 0 && (
        <View style={screenStyles.card}>
          <Text style={screenStyles.cardTitle}>No reports yet</Text>
          <Text style={screenStyles.body}>
            Use Report an Item to add the first report.
          </Text>
        </View>
      )}
      {!loading && !loadError && reports.length > 0 && (
        <>
          <AppTextInput
            label="Search by item name"
            placeholder="e.g. Wallet"
            value={search}
            onChangeText={setSearch}
            autoCapitalize="none"
          />
          <ReportFilters
            label="Status"
            options={["All statuses", ...statuses]}
            selected={status}
            onChange={setStatus}
          />
          <ReportFilters
            label="Category"
            options={["All categories", ...categories]}
            selected={category}
            onChange={setCategory}
          />
          <Text accessibilityLiveRegion="polite" style={styles.count}>
            {visibleReports.length}{" "}
            {visibleReports.length === 1 ? "report" : "reports"}
          </Text>
          {visibleReports.length === 0 && (
            <View style={screenStyles.card}>
              <Text style={screenStyles.cardTitle}>No matching reports</Text>
              <Text style={screenStyles.body}>
                Try another name or clear the filters.
              </Text>
              <AppButton
                text="Clear Search and Filters"
                secondary
                onPress={clearFilters}
              />
            </View>
          )}
          {visibleReports.map((report) => (
            <ReportItem key={report.id} report={report} onOpen={openDetails} />
          ))}
        </>
      )}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  actions: { flexDirection: "row", gap: 8, marginBottom: 14 },
  reportAction: { flex: 1 },
  count: {
    fontSize: 15,
    fontWeight: "600",
    color: "#52675F",
    marginBottom: 10,
  },
});
