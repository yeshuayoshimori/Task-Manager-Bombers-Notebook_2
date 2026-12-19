import { Stack } from "expo-router";
import { TasksProvider } from "../context/TasksContext";
import { colors } from "../theme";

export default function RootLayout() {
    return (
        <TasksProvider>
        <Stack screenOptions={{ headerStyle: { backgroundColor: colors.cover }, headerTintColor: colors.card }}>
            <Stack.Screen name="index" options={{ title: "Bombers' Notebook" }} />
            <Stack.Screen name="task/[id]" options={{ title: "Task" }} />
            <Stack.Screen name="edit" options={{ title: "Add Task" }} />
        </Stack>
        </TasksProvider>
    )
}
