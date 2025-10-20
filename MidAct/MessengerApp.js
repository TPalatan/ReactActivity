import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Image,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

// 👇 Local avatar imports
import meAvatar from "../assets/me.jpg";
import otherAvatar from "../assets/others.jpg";

export default function MessengerApp() {
  const [messages, setMessages] = useState([
    { id: "1", text: "Hey there! 👋", sender: "other" },
    { id: "2", text: "Hi! How are you?", sender: "me" },
  ]);
  const [newMessage, setNewMessage] = useState("");

  const sendMessage = () => {
    if (newMessage.trim() === "") return;
    setMessages([
      ...messages,
      { id: Date.now().toString(), text: newMessage, sender: "me" },
    ]);
    setNewMessage("");
  };

  const renderItem = ({ item }) => (
    <View
      style={[
        styles.messageRow,
        item.sender === "me" ? styles.rowRight : styles.rowLeft,
      ]}
    >
      {/* Avatar (Chat Head) */}
      {item.sender === "other" && (
        <Image source={otherAvatar} style={styles.avatar} />
      )}

      {/* Message Bubble */}
      <View
        style={[
          styles.messageBubble,
          item.sender === "me" ? styles.myMessage : styles.otherMessage,
        ]}
      >
        <Text
          style={[
            styles.messageText,
            item.sender === "me"
              ? styles.myMessageText
              : styles.otherMessageText,
          ]}
        >
          {item.text}
        </Text>
      </View>

      {/* Avatar for me (right side) */}
      {item.sender === "me" && <Image source={meAvatar} style={styles.avatar} />}
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* ✅ Ensures content below system status bar */}
      <StatusBar barStyle="light-content" backgroundColor="#0084ff" />

      {/* ✅ Header / Navigation Bar */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => alert("Back pressed")}>
          <Ionicons name="arrow-back" size={26} color="#fff" />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Image source={otherAvatar} style={styles.headerAvatar} />
          <View>
            <Text style={styles.headerName}>John Doe</Text>
            <Text style={styles.headerStatus}>Active now</Text>
          </View>
        </View>

        {/* Right icons */}
        <View style={styles.headerRight}>
          <Ionicons name="call-outline" size={22} color="#fff" style={styles.headerIcon} />
          <Ionicons name="videocam-outline" size={22} color="#fff" />
        </View>
      </View>

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={80}
      >
        {/* Messages */}
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingVertical: 10 }}
          showsVerticalScrollIndicator={false}
        />

        {/* Input Bar */}
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            value={newMessage}
            onChangeText={setNewMessage}
          />
          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Text style={styles.sendText}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#e5e5e5",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },

  // HEADER
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0084ff",
    paddingHorizontal: 12,
    paddingVertical: 10,
    justifyContent: "space-between",
  },
  headerCenter: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginLeft: 10,
  },
  headerAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    marginRight: 10,
  },
  headerName: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },
  headerStatus: {
    color: "#d4e7ff",
    fontSize: 13,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerIcon: {
    marginRight: 12,
  },

  // CHAT BODY
  container: {
    flex: 1,
    paddingHorizontal: 10,
  },
  messageRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginVertical: 4,
  },
  rowLeft: {
    justifyContent: "flex-start",
  },
  rowRight: {
    justifyContent: "flex-end",
  },
  avatar: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
    marginHorizontal: 6,
  },
  messageBubble: {
    padding: 10,
    borderRadius: 18,
    maxWidth: "70%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  myMessage: {
    backgroundColor: "#0084ff",
    borderBottomRightRadius: 2,
  },
  otherMessage: {
    backgroundColor: "#f0f0f0",
    borderBottomLeftRadius: 2,
  },
  messageText: {
    fontSize: 16,
  },
  myMessageText: {
    color: "#fff",
  },
  otherMessageText: {
    color: "#000",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    borderTopWidth: 1,
    borderTopColor: "#ccc",
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: Platform.OS === "ios" ? 10 : 6,
    marginRight: 8,
    backgroundColor: "#f9f9f9",
  },
  sendButton: {
    backgroundColor: "#0084ff",
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  sendText: {
    color: "white",
    fontWeight: "600",
  },
});
