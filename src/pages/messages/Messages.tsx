import React, { useState, useEffect, KeyboardEvent } from 'react';
import { 
  Grid, Paper, Typography, Box, List, ListItem, 
  ListItemText, ListItemAvatar, Avatar, TextField, Button 
} from '@mui/material';

interface Message {
  id: string;
  sender: string;
  content: string;
  timestamp: string;
}

interface Conversation {
  id: string;
  participant: string;
  lastMessage: string;
  unread: number;
}

// Add ButtonProps type
import { ButtonProps } from '@mui/material';

const Messages = () => {
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: '1',
      participant: 'John Doe',
      lastMessage: 'Hey, are you available for tutoring?',
      unread: 2
    },
    {
      id: '2',
      participant: 'Jane Smith',
      lastMessage: 'Thanks for the help!',
      unread: 0
    }
  ]);

  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'me',
      content: 'Hi, how can I help you?',
      timestamp: '10:30 AM'
    },
    {
      id: '2',
      sender: 'John Doe',
      content: 'I need help with React programming',
      timestamp: '10:31 AM'
    }
  ]);
  
  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    // Fetch conversations
    // TODO: Implement API call
  }, []);

  useEffect(() => {
    if (selectedConversation) {
      // Fetch messages for selected conversation
      // TODO: Implement API call
    }
  }, [selectedConversation]);

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;
    // TODO: Implement send message API call
    setNewMessage('');
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <Grid container spacing={2} sx={{ height: 'calc(100vh - 200px)' }}>
      <Grid item xs={12} md={4}>
        <Paper sx={{ height: '100%' }}>
          <Typography variant="h6" sx={{ p: 2 }}>
            Conversations
          </Typography>
          <List>
            {conversations.map((conv) => (
              <ListItem 
                key={conv.id}
                onClick={() => setSelectedConversation(conv.id)}
                sx={{ 
                  cursor: 'pointer',
                  bgcolor: selectedConversation === conv.id ? 'action.selected' : 'inherit'
                }}
              >
                <ListItemAvatar>
                  <Avatar>{conv.participant[0]}</Avatar>
                </ListItemAvatar>
                <ListItemText 
                  primary={conv.participant}
                  secondary={conv.lastMessage}
                />
                {conv.unread > 0 && (
                  <Box 
                    sx={{ 
                      bgcolor: 'primary.main',
                      color: 'white',
                      borderRadius: '50%',
                      p: 1,
                      minWidth: 24,
                      textAlign: 'center'
                    }}
                  >
                    {conv.unread}
                  </Box>
                )}
              </ListItem>
            ))}
          </List>
        </Paper>
      </Grid>
      
      <Grid item xs={12} md={8}>
        <Paper sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          {selectedConversation ? (
            <>
              <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
                <Typography variant="h6">
                  {conversations.find(c => c.id === selectedConversation)?.participant}
                </Typography>
              </Box>
              
              <Box sx={{ flexGrow: 1, overflow: 'auto', p: 2 }}>
                {messages.map((message) => (
                  <Box
                    key={message.id}
                    sx={{
                      display: 'flex',
                      justifyContent: message.sender === 'me' ? 'flex-end' : 'flex-start',
                      mb: 2
                    }}
                  >
                    <Paper
                      sx={{
                        p: 2,
                        bgcolor: message.sender === 'me' ? 'primary.main' : 'grey.100',
                        color: message.sender === 'me' ? 'white' : 'inherit'
                      }}
                    >
                      <Typography>{message.content}</Typography>
                      <Typography variant="caption" display="block">
                        {message.timestamp}
                      </Typography>
                    </Paper>
                  </Box>
                ))}
              </Box>
              
              <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
                <Grid container spacing={2}>
                  <Grid item xs>
                    <TextField
                      fullWidth
                      placeholder="Type a message"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    />
                  </Grid>
                  <Grid item>
                    <Button 
                      variant="contained" 
                      onClick={handleSendMessage}
                    >
                      Send
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </>
          ) : (
            <Box 
              sx={{ 
                height: '100%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center' 
              }}
            >
              <Typography color="textSecondary">
                Select a conversation to start messaging
              </Typography>
            </Box>
          )}
        </Paper>
      </Grid>
    </Grid>
  );
};

export default Messages;