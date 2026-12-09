import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { ReportsProvider } from "../data/ReportsContext";
import { SessionContext } from "../data/SessionContext";

export default function RootLayout() {
    const [session, setSession] = useState("welcome");

    return (
        <SessionContext.Provider value={{ setSession }}>
            <ReportsProvider>
                <StatusBar style="light" />
                <Stack screenOptions={{
                    headerStyle: { backgroundColor: "#203B35" },
                    headerTintColor: "#fff",
                    headerBackButtonDisplayMode: "minimal",
                    contentStyle: { backgroundColor: "#F5F3EE" }
                }}>
                    <Stack.Protected guard={session === "welcome"}>
                        <Stack.Screen name="index" options={{ title: "Welcome" }} />
                    </Stack.Protected>
                    <Stack.Protected guard={session === "login"}>
                        <Stack.Screen name="login" options={{ title: "Login" }} />
                    </Stack.Protected>
                    <Stack.Protected guard={session === "signedIn"}>
                        <Stack.Screen name="home" options={{ title: "Campus reports" }} />
                        <Stack.Screen name="details" options={{ title: "Item Details" }} />
                        <Stack.Screen name="report" options={{ title: "Report Item" }} />
                        <Stack.Screen name="edit" options={{ title: "Edit Report" }} />
                        <Stack.Screen name="settings" options={{ title: "Settings" }} />
                    </Stack.Protected>
                </Stack>
            </ReportsProvider>
        </SessionContext.Provider>
    );
}
