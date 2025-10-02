import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  SafeAreaView,
  View,
  Image,
  Text,
  TouchableOpacity,
} from "react-native";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />

      {/*Карточка*/}
      <View style={styles.card}>
        {/*Аватар*/}
        <Image
          style={styles.avatar}
          source={{
            uri: "https://png.klev.club/uploads/posts/2024-04/png-klev-club-v2b8-p-avatarka-png-1.png"
          }}
        />

        {/*Информация о пользователе*/}
        <View style={styles.textContainer}>
          <Text style={styles.name}>София Бальчинова</Text>
          <Text style={styles.title}>Junior Frontend Developer</Text>
          <Text style={styles.bio}>
            Люблю React Native, путешествия и свою семью. Учусь разрабатывать приложения.
          </Text>
        </View>

        {/*Навыки*/}
        <View style={styles.skillsContainer}>
          <Text style={styles.skill}>HTML</Text>
          <Text style={styles.skill}>CSS</Text>
          <Text style={styles.skill}>JavaScript</Text>
          <Text style={styles.skill}>React Native</Text>
          <Text style={styles.skill}>UI/UX</Text>
        </View>

        {/*Кнопка*/}
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Подписаться</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f0f0",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  textContainer: {
    alignItems: "center",
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    color: "#636363",
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    color: "#888",
    textAlign: "center",
  },
  skillsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 16,
    justifyContent: "center",
  },
  skill: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    backgroundColor: "#e0e0e0",
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 8,
    fontSize: 14,
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    marginTop: 8,
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
});
