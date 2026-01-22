import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Avatar } from 'react-native-paper';
import { ChatMessage } from '../types';
import { formatRelativeTime } from '../utils/helpers';

interface ChatBubbleProps {
  message: ChatMessage;
  isOwnMessage: boolean;
  showAvatar: boolean;
  showTimestamp: boolean;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({
  message,
  isOwnMessage,
  showAvatar,
  showTimestamp,
}) => {
  const getInitials = (name: string): string => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <View style={[styles.container, isOwnMessage && styles.ownContainer]}>
      {/* Avatar */}
      {!isOwnMessage && (
        <View style={styles.avatarContainer}>
          {showAvatar ? (
            message.userPhoto ? (
              <Avatar.Image size={32} source={{ uri: message.userPhoto }} />
            ) : (
              <Avatar.Text
                size={32}
                label={getInitials(message.userName)}
                style={styles.avatar}
              />
            )
          ) : (
            <View style={styles.avatarPlaceholder} />
          )}
        </View>
      )}

      <View style={[styles.bubbleContainer, isOwnMessage && styles.ownBubbleContainer]}>
        {/* Username */}
        {showAvatar && !isOwnMessage && (
          <Text variant="labelSmall" style={styles.userName}>
            {message.userName}
          </Text>
        )}

        {/* Message Bubble */}
        <View
          style={[
            styles.bubble,
            isOwnMessage ? styles.ownBubble : styles.otherBubble,
          ]}
        >
          <Text
            variant="bodyMedium"
            style={[styles.messageText, isOwnMessage && styles.ownMessageText]}
          >
            {message.text}
          </Text>
        </View>

        {/* Timestamp */}
        {showTimestamp && (
          <Text
            variant="labelSmall"
            style={[styles.timestamp, isOwnMessage && styles.ownTimestamp]}
          >
            {formatRelativeTime(message.timestamp)}
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginBottom: 4,
    paddingHorizontal: 4,
  },
  ownContainer: {
    flexDirection: 'row-reverse',
  },
  avatarContainer: {
    width: 40,
    alignItems: 'center',
  },
  avatar: {
    backgroundColor: '#1976d2',
  },
  avatarPlaceholder: {
    width: 32,
    height: 32,
  },
  bubbleContainer: {
    maxWidth: '75%',
    alignItems: 'flex-start',
  },
  ownBubbleContainer: {
    alignItems: 'flex-end',
  },
  userName: {
    color: '#666',
    marginBottom: 4,
    marginLeft: 8,
  },
  bubble: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
    maxWidth: '100%',
  },
  otherBubble: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  ownBubble: {
    backgroundColor: '#1976d2',
    borderTopRightRadius: 4,
  },
  messageText: {
    color: '#1a1a2e',
    lineHeight: 20,
  },
  ownMessageText: {
    color: '#fff',
  },
  timestamp: {
    color: '#999',
    marginTop: 4,
    marginLeft: 8,
  },
  ownTimestamp: {
    marginLeft: 0,
    marginRight: 8,
  },
});

export default ChatBubble;
