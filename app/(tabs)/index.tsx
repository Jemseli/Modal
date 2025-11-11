import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function HomeScreen() {
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const colorScheme = useColorScheme() ?? "light";

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ThemedView style={styles.container}>
        <Pressable onPress={() => setModalVisible(true)}>
          <ThemedText type="defaultSemiBold" style={styles.showText}>
            Show modal message
          </ThemedText>
        </Pressable>

        <Modal
          animationType="slide"
          transparent={false}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <SafeAreaView style={styles.modalContainer}>
            <View style={styles.modalBox}>
              <Text style={styles.modalText}>This is modal...</Text>

              <Pressable onPress={() => setModalVisible(false)}>
                <Text style={styles.closeText}>Close</Text>
              </Pressable>
            </View>
          </SafeAreaView>
        </Modal>
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  showText: {
    fontSize: 16,
    color: "black",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  modalBox: {
    marginHorizontal: 30,
    paddingVertical: 30,
    backgroundColor: "#fff",
    elevation: 2,
    borderRadius: 4,
  },
  modalText: {
    textAlign: "center",
    fontSize: 16,
    marginBottom: 20,
  },
  closeText: {
    textAlign: "center",
    fontSize: 16,
    fontWeight: "bold",
  },
});