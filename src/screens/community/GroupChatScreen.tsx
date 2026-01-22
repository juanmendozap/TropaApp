import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  Text,
  TextInput,
  Surface,
  Avatar,
  useTheme,
  ActivityIndicator,
  Chip,
} from 'react-native-paper';
import { ChatMessage } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useI18n } from '../../i18n';
import { formatRelativeTime } from '../../utils/helpers';
import ChatBubble from '../../components/ChatBubble';

// Demo messages for testing
const DEMO_MESSAGES: ChatMessage[] = [
  {
    id: '1',
    userId: 'coach-maria',
    userName: 'Coach Maria',
    text: 'Welcome to the TROPA community! Feel free to ask any questions about your workouts or nutrition.',
    timestamp: Date.now() - 3600000 * 24, // 1 day ago
  },
  {
    id: '2',
    userId: 'member-carlos',
    userName: 'Carlos',
    text: 'Just finished the resistance band workout. Those band pull-aparts really burn!',
    timestamp: Date.now() - 3600000 * 2, // 2 hours ago
  },
  {
    id: '3',
    userId: 'coach-maria',
    userName: 'Coach Maria',
    text: 'Great work Carlos! Remember to focus on squeezing your shoulder blades together at the end of each rep.',
    timestamp: Date.now() - 3600000, // 1 hour ago
  },
  {
    id: '4',
    userId: 'member-sofia',
    userName: 'Sofia',
    text: 'The protein oatmeal recipe is amazing! Perfect pre-workout meal.',
    timestamp: Date.now() - 1800000, // 30 min ago
  },
  {
    id: '5',
    userId: 'member-carlos',
    userName: 'Carlos',
    text: 'Anyone else doing the boxing combos today? Looking for a training partner!',
    timestamp: Date.now() - 600000, // 10 min ago
  },
];

const GroupChatScreen: React.FC = () => {
  const theme = useTheme();
  const { user, isDemoMode } = useAuth();
  const { t } = useI18n();
  const flatListRef = useRef<FlatList>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);

  // Initialize messages
  useEffect(() => {
    if (isDemoMode) {
      // Demo mode: use local messages
      setMessages(DEMO_MESSAGES);
      setIsLoading(false);
    } else {
      // Real Firebase: subscribe to messages
      initFirebaseChat();
    }
  }, [isDemoMode]);

  const initFirebaseChat = async () => {
    try {
      const { subscribeToMessages } = await import('../../services/chat');
      const unsubscribe = subscribeToMessages((newMessages) => {
        setMessages(newMessages);
        setIsLoading(false);
      });
      return () => unsubscribe();
    } catch (error) {
      console.log('Firebase chat not available, using demo messages');
      setMessages(DEMO_MESSAGES);
      setIsLoading(false);
    }
  };

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    if (messages.length > 0 && flatListRef.current) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !user || isSending) return;

    const messageText = newMessage.trim();
    setNewMessage('');
    setIsSending(true);

    if (isDemoMode) {
      // Demo mode: add message locally
      const newMsg: ChatMessage = {
        id: `msg-${Date.now()}`,
        userId: user.id,
        userName: user.displayName,
        userPhoto: user.photoURL,
        text: messageText,
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, newMsg]);
      setIsSending(false);
      return;
    }

    // Real Firebase: send message
    try {
      const { sendMessage } = await import('../../services/chat');
      await sendMessage(user, messageText);
    } catch (error) {
      console.error('Error sending message:', error);
      setNewMessage(messageText);
    } finally {
      setIsSending(false);
    }
  };

  const renderMessage = ({ item, index }: { item: ChatMessage; index: number }) => {
    const isOwnMessage = item.userId === user?.id;
    const showAvatar =
      index === 0 || messages[index - 1]?.userId !== item.userId;
    const showTimestamp =
      index === messages.length - 1 ||
      messages[index + 1]?.userId !== item.userId ||
      messages[index + 1]?.timestamp - item.timestamp > 300000;

    return (
      <ChatBubble
        message={item}
        isOwnMessage={isOwnMessage}
        showAvatar={showAvatar}
        showTimestamp={showTimestamp}
      />
    );
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>{t.community.loadingChat}</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      {/* Header */}
      <Surface style={styles.header} elevation={1}>
        <View style={styles.headerContent}>
          <Avatar.Icon
            size={40}
            icon="account-group"
            style={styles.groupAvatar}
          />
          <View style={styles.headerText}>
            <View style={styles.headerTitleRow}>
              <Text variant="titleMedium" style={styles.headerTitle}>
                {t.community.title}
              </Text>
              {isDemoMode && (
                <Chip style={styles.demoBadge} textStyle={styles.demoBadgeText} compact>
                  {t.community.demo}
                </Chip>
              )}
            </View>
            <Text variant="bodySmall" style={styles.headerSubtitle}>
              {messages.length} {t.community.messages}
            </Text>
          </View>
        </View>
      </Surface>

      {/* Messages List */}
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messagesList}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => {
          flatListRef.current?.scrollToEnd({ animated: false });
        }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Avatar.Icon
              size={64}
              icon="chat-outline"
              style={styles.emptyIcon}
            />
            <Text variant="titleMedium" style={styles.emptyText}>
              {t.community.welcome}
            </Text>
            <Text variant="bodyMedium" style={styles.emptySubtext}>
              {t.community.beFirst}
            </Text>
          </View>
        }
      />

      {/* Message Input */}
      <Surface style={styles.inputContainer} elevation={2}>
        <TextInput
          value={newMessage}
          onChangeText={setNewMessage}
          placeholder={t.community.typeMessage}
          mode="outlined"
          style={styles.input}
          outlineStyle={styles.inputOutline}
          multiline
          maxLength={500}
          right={
            <TextInput.Icon
              icon="send"
              disabled={!newMessage.trim() || isSending}
              onPress={handleSendMessage}
              color={newMessage.trim() ? theme.colors.primary : '#999'}
            />
          }
        />
      </Surface>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0f',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0a0a0f',
  },
  loadingText: {
    marginTop: 16,
    color: '#8a8a8a',
  },
  header: {
    backgroundColor: '#12121a',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1f1f2e',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  groupAvatar: {
    backgroundColor: '#1b5299',
  },
  headerText: {
    marginLeft: 12,
    flex: 1,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    fontWeight: 'bold',
    color: '#ffffff',
  },
  demoBadge: {
    backgroundColor: 'rgba(230, 57, 70, 0.2)',
    height: 22,
  },
  demoBadgeText: {
    fontSize: 10,
    color: '#e63946',
  },
  headerSubtitle: {
    color: '#8a8a8a',
  },
  messagesList: {
    padding: 16,
    paddingBottom: 8,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
  },
  emptyIcon: {
    backgroundColor: '#1f1f2e',
    marginBottom: 16,
  },
  emptyText: {
    color: '#8a8a8a',
    marginBottom: 8,
  },
  emptySubtext: {
    color: '#666',
  },
  inputContainer: {
    padding: 12,
    backgroundColor: '#12121a',
    borderTopWidth: 1,
    borderTopColor: '#1f1f2e',
  },
  input: {
    backgroundColor: '#1a1a24',
    maxHeight: 100,
  },
  inputOutline: {
    borderRadius: 24,
  },
});

export default GroupChatScreen;
