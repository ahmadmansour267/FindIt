import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { initialReports } from "./reports";
import { savedReportsSchema } from "./validation";

const ReportsContext = createContext(null);
const STORAGE_KEY = "FINDIT_REPORTS";

export function ReportsProvider({ children }) {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState("");
    const writing = useRef(false);

    function loadReports() {
        AsyncStorage.getItem(STORAGE_KEY)
            .then((savedReports) => {
                // Only use the sample reports on the first run. An empty array is saved data.
                const loadedReports = savedReports === null
                    ? initialReports
                    : savedReportsSchema.parse(JSON.parse(savedReports));
                setReports(loadedReports);
            })
            .catch(() => setLoadError("Could not load the saved reports. Please try again."))
            .finally(() => setLoading(false));
    }

    function retryLoad() {
        setLoadError("");
        setLoading(true);
        loadReports();
    }

    useEffect(() => {
        loadReports();
    }, []);

    async function saveReports(updatedReports) {
        if (writing.current || loading || loadError) return false;
        writing.current = true;
        try {
            // Update the screens only after the save succeeds.
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedReports));
            setReports(updatedReports);
            return true;
        } catch {
            return false;
        } finally {
            writing.current = false;
        }
    }

    function addReport(values) {
        const nextId = Math.max(0, ...reports.map((report) => Number(report.id))) + 1;
        return saveReports([{ ...values, id: String(nextId) }, ...reports]);
    }

    function editReport(id, values) {
        const updatedReports = reports.map((report) => report.id === id ? { ...report, ...values } : report);
        return saveReports(updatedReports);
    }

    function deleteReport(id) {
        return saveReports(reports.filter((report) => report.id !== id));
    }

    return (
        <ReportsContext.Provider value={{ reports, loading, loadError, retryLoad, addReport, editReport, deleteReport }}>
            {children}
        </ReportsContext.Provider>
    );
}

export function useReports() {
    return useContext(ReportsContext);
}
