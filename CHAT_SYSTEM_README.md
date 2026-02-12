# Real-Time Chat System Documentation

## Overview
The platform now includes a fully functional real-time chat system using Socket.IO that allows volunteers and NGOs to communicate seamlessly.

## Features

### Real-Time Messaging
- Instant message delivery using WebSocket connections
- Message persistence in MongoDB
- Typing indicators
- Read receipts
- Unread message counts
- Message history

### User Interface
- Conversation list with search functionality
- Real-time message updates
- Responsive design for mobile and desktop
- Avatar initials for users
- Timestamp formatting (relative and absolute)
- Empty state messages

### Technical Implementation
- Socket.IO for real-time communication
- MongoDB for message and conversation storage
- Custom Next.js server for Socket.IO integration
- Separate chat components for volunteers and NGOs

## How to Use

### Starting the Server
```bash
npm run dev
```

This will start the custom server with Socket.IO support on `http://localhost:3000`

### For Volunteers
1. Navigate to the volunteer dashboard
2. Click on "Chat" in the sidebar
3. Select a conversation from the list or wait for an NGO to message you
4. Type your message and press Enter or click Send

### For NGOs
1. Navigate to the NGO dashboard
2. Click on "Messages" in the sidebar
3. Select a conversation from the list or wait for a volunteer to message you
4. Type your message and press Enter or click Send

## Creating Test Conversations

To test the chat system, you can create a conversation between a volunteer and NGO using the API:

```javascript
// Example: Create a conversation
fetch('/api/conversations/create', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    user1Id: 'volunteer_id_here',
    user1Name: 'Volunteer Name',
    user1Type: 'volunteer',
    user2Id: 'ngo_id_here',
    user2Name: 'NGO Name',
    user2Type: 'ngo'
  })
})
```

## Database Collections

### messages
Stores individual messages with the following structure:
- `conversationId`: Unique identifier for the conversation
- `senderId`: ID of the message sender
- `senderName`: Name of the sender
- `senderType`: 'volunteer' or 'ngo'
- `receiverId`: ID of the message receiver
- `receiverName`: Name of the receiver
- `receiverType`: 'volunteer' or 'ngo'
- `message`: The message content
- `timestamp`: When the message was sent
- `read`: Boolean indicating if the message has been read

### conversations
Stores conversation metadata:
- `conversationId`: Unique identifier (format: userId1_userId2, sorted)
- `participants`: Array of participant objects with userId, userName, userType
- `lastMessage`: The most recent message text
- `lastMessageTime`: Timestamp of the last message
- `unreadCount`: Object mapping userId to unread count

## Socket.IO Events

### Client to Server
- `user:join` - User connects with their ID
- `message:send` - Send a message to another user
- `message:read` - Mark messages as read
- `typing:start` - Indicate user is typing
- `typing:stop` - Indicate user stopped typing

### Server to Client
- `message:receive` - Receive a new message
- `message:sent` - Confirmation that message was sent
- `message:marked-read` - Messages were marked as read
- `typing:show` - Show typing indicator
- `typing:hide` - Hide typing indicator

## API Endpoints

### GET /api/conversations?userId={userId}
Fetch all conversations for a user

### GET /api/messages?conversationId={conversationId}
Fetch all messages in a conversation

### POST /api/messages
Send a new message
```json
{
  "senderId": "string",
  "senderName": "string",
  "senderType": "volunteer|ngo",
  "receiverId": "string",
  "receiverName": "string",
  "receiverType": "volunteer|ngo",
  "message": "string"
}
```

### PUT /api/messages
Mark messages as read
```json
{
  "conversationId": "string",
  "userId": "string"
}
```

### POST /api/conversations/create
Create a new conversation
```json
{
  "user1Id": "string",
  "user1Name": "string",
  "user1Type": "volunteer|ngo",
  "user2Id": "string",
  "user2Name": "string",
  "user2Type": "volunteer|ngo"
}
```

## Features in Action

### Typing Indicators
When a user types, the other user sees a typing indicator with animated dots.

### Unread Counts
Conversations show unread message counts as badges. When a conversation is opened, messages are automatically marked as read.

### Real-Time Updates
- Messages appear instantly for both sender and receiver
- Conversation list updates automatically with new messages
- Timestamps update dynamically

### Search
Users can search through their conversations by participant name.

## Troubleshooting

### Messages not appearing in real-time
- Check that the Socket.IO server is running
- Verify both users are connected (check browser console for "Socket connected" message)
- Ensure MongoDB is running and accessible

### Connection issues
- Make sure you're running `npm run dev` (not `next dev`)
- Check that port 3000 is not blocked by firewall
- Verify the socket URL in `lib/socket.ts` matches your server

### Database errors
- Ensure MongoDB connection string is correct in `.env.local`
- Verify the database name is 'volunteer-ngo-connect'
- Check that collections have proper indexes

## Future Enhancements
- File/image sharing
- Voice messages
- Group chats for events
- Message reactions
- Push notifications
- Message search
- Archive conversations
- Block users
