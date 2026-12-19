import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native'; //Flat list give it data but it doesnt render, an optimize way to show stuff
import TaskCard from "../components/TaskCard";
import { useTasks } from "../context/TasksContext";
import { colors, spacing, text } from "../theme";

export default function HomeScreen() {
    const { tasks } = useTasks();

    return (
        <View style={styles.screen}>
            <FlatList
                data={tasks}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                ListEmptyComponent={<Text style={styles.empty}>No tasks yet. Tap + to add one.</Text>}
                renderItem={({ item }) => <TaskCard task={item} />}
            />
            <Pressable style={styles.fab} onPress={() => router.push("/edit")}>
                <Text style={styles.fabText}>+</Text>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.parchment },
    list: { padding: spacing.md, gap: 10, paddingBottom: 100 },
    empty: { fontSize: text.body, color: colors.inkSoft, textAlign: "center", marginTop: spacing.lg },
    fab: {
        position: "absolute", right: spacing.lg, bottom: spacing.lg,
        width: 60, height: 60, borderRadius: 30,
        backgroundColor: colors.gold, borderWidth: 2, borderColor: colors.cover,
        alignItems: "center", justifyContent: "center",
    },
    fabText: { fontSize: 34, color: colors.cover, fontWeight: "bold", marginTop: -2 },
})
