import {
  ref,
  push,
  onValue,
  query,
  orderByChild,
  limitToLast,
  remove,
  off,
  DataSnapshot,
} from 'firebase/database';
import { database } from './firebase';
import { ChatMessage, User } from '../types';

const CHAT_PATH = 'groupChat/messages';
const MESSAGE_LIMIT = 100;

// Send a new message
export const sendMessage = async (
  user: User,
  text: string
): Promise<string> => {
  if (!text.trim()) {
    throw new Error('Message cannot be empty');
  }

  const messagesRef = ref(database, CHAT_PATH);
  const newMessageRef = push(messagesRef);

  const message: Omit<ChatMessage, 'id'> = {
    userId: user.id,
    userName: user.displayName,
    userPhoto: user.photoURL,
    text: text.trim(),
    timestamp: Date.now(),
  };

  await push(messagesRef, message);

  return newMessageRef.key || '';
};

// Subscribe to messages (real-time listener)
export const subscribeToMessages = (
  callback: (messages: ChatMessage[]) => void
): (() => void) => {
  const messagesRef = ref(database, CHAT_PATH);
  const messagesQuery = query(
    messagesRef,
    orderByChild('timestamp'),
    limitToLast(MESSAGE_LIMIT)
  );

  const handleSnapshot = (snapshot: DataSnapshot) => {
    const messages: ChatMessage[] = [];

    snapshot.forEach((childSnapshot) => {
      const data = childSnapshot.val();
      messages.push({
        id: childSnapshot.key || '',
        userId: data.userId,
        userName: data.userName,
        userPhoto: data.userPhoto,
        text: data.text,
        timestamp: data.timestamp,
      });
    });

    // Sort by timestamp (ascending for chat display)
    messages.sort((a, b) => a.timestamp - b.timestamp);

    callback(messages);
  };

  onValue(messagesQuery, handleSnapshot);

  // Return unsubscribe function
  return () => off(messagesQuery);
};

// Delete a message (admin function)
export const deleteMessage = async (messageId: string): Promise<void> => {
  const messageRef = ref(database, `${CHAT_PATH}/${messageId}`);
  await remove(messageRef);
};

// Get message count
export const getMessageCount = async (): Promise<number> => {
  return new Promise((resolve) => {
    const messagesRef = ref(database, CHAT_PATH);

    onValue(messagesRef, (snapshot) => {
      resolve(snapshot.size);
    }, { onlyOnce: true });
  });
};

// Format message for display
export const formatMessage = (message: ChatMessage): string => {
  const date = new Date(message.timestamp);
  const time = date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
  return `[${time}] ${message.userName}: ${message.text}`;
};
