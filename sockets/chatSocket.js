import { db } from "../db.js";

export default function chatSocket(io) {
  io.on("connection", (socket) => {
    console.log("New user connected:", socket.id);

    socket.on("sendMessage", (data) => {
      const { sender_id, receiver_id, message } = data;

      // Save message in MySQL
      db.query(
        "INSERT INTO messages (sender_id, receiver_id, message) VALUES (?,?,?)",
        [sender_id, receiver_id, message]
      );

      // Send message to receiver
      io.emit("receiveMessage", data);
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
}
