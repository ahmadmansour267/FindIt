import { router } from "expo-router";
import { useContext } from "react";
import { Text, View } from "react-native";
import AppButton from "../components/AppButton";
import AppScreen from "../components/AppScreen";
import { screenStyles } from "../components/screenStyles";
import { SessionContext } from "../data/SessionContext";

export default function SettingsScreen() {
    const { setSession,user } = useContext(SessionContext);

    function logout() {
        setSession("login");
    }

    return (
        <AppScreen>
            <Text accessibilityRole="header" style={screenStyles.heading}>Settings</Text>
            <View style={screenStyles.card}>
                <Text style={screenStyles.cardTitle}>About FindIt</Text>
                <Text style={screenStyles.body}>
                    FindIt helps Haigazian University students report and find lost belongings on campus.
                    Reports are visible to all signed-in students.
                </Text>
            </View>
            <Text style={screenStyles.subtitle}>Signed in as {user?.email}</Text><AppButton text="Log Out" onPress={logout} />
            <AppButton text="Back to Reports" secondary onPress={() => router.dismissTo("/home")} />
        </AppScreen>
    );
}

