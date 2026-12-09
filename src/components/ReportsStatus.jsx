import { ActivityIndicator, Text } from "react-native";
import { useReports } from "../data/ReportsContext";
import AppButton from "./AppButton";
import { screenStyles } from "./screenStyles";

export default function ReportsStatus() {
    const { loading, loadError, retryLoad } = useReports();

    if (loading) {
        return (
            <>
                <ActivityIndicator color="#285548" />
                <Text accessibilityLiveRegion="polite" style={screenStyles.body}>Loading reports…</Text>
            </>
        );
    }

    if (loadError) {
        return (
            <>
                <Text accessibilityRole="alert" style={screenStyles.error}>{loadError}</Text>
                <AppButton text="Try again" onPress={retryLoad} />
            </>
        );
    }

    return null;
}
