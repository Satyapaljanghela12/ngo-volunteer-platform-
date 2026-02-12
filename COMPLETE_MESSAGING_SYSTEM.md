# Complete Messaging System Documentation

## Overview
The platform has a fully functional real-time messaging system that allows NGOs and volunteers to communicate seamlessly. Messages are persisted in MongoDB and delivered in real-time using Socket.IO.

## Features
- ✅ Real-time bidirectional messaging
- ✅ Message persistence in MongoDB
- ✅ Typing indicators
- ✅ Read receipts
- ✅ Unread message counts
- ✅ Conversation auto-open from application management
- ✅ Search conversations
- ✅ Message history

## User Flows

### 1. NGO → Volunteer Messaging

#### From Application Management:
1. NGO views applications in **Application Management** section
2. NGO clicks **Message** button on any application (pending, accepted, or rejected)
3. System creates/finds conversation between NGO and volunteer
4. NGO is redirected to **Messages** section
5. Conversation automatically opens with the selected volunteer
6. NGO can send messages in real-time

#### From Messages Section:
1. NGO navigates to **Messages** section
2. NGO sees list of all conversations with volunteers
3. NGO clicks on any conversation to open chat
4. NGO can send messages, see typing indicators, and view message history

### 2. Volunteer → NGO Messaging

#### From My Applications:
1. Volunteer views applications in **My Applications** section
2. Volunteer clicks **Message** button on any application
3. System creates/finds conversation between volunteer and NGO
4. Volunteer is redirected to **Chat** section
5. Conversation automatically opens with the selected NGO
6. Volunteer can send messages in real-time

#### From Chat Section:
1. Volunteer navigates to **Chat** section
2. Volunteer sees list of all conversations with NGOs
3. Volunteer clicks on any conversation to open chat
4. Volunteer can send messages, see typing indicators, and view message history

## Technical Implementation

### Components

#### NGO Side:
- **ApplicationManagement.tsx**: Message button creates conversation and redirects
- **MessagingCenter.tsx**: Full chat interface with auto-open functionality
- **Sidebar.tsx**: Navigation to Messages section

#### Volunteer Side:
- **MyApplications.tsx**: Message button creates conversation and redirects
- **Chat.tsx**: Full chat interface with auto-open functionality
- **Sidebar.tsx**: Navigation to Chat section

### API Routes

#### `/api/conversations/create` (POST)
Creates or retrieves existing conversation between two users.

**Request Body:**
```json
{
  "user1Id": "string",
  "user1Name": "string",
  "user1Type": "volunteer" | "ngo",
  "user2Id": "string",
  "user2Name": "string",
  "user2Type": "volunteer" | "ngo"
}
```

**Response:**
```json
{
  "success": true,
  "conversation": {
    "conversationId": "string",
    "participants": [...],
    "lastMessage": "string",
    "lastMessageTime": "Date",
    "unreadCount": {}
  }
}
```

#### `/api/conversations` (GET)
Fetches all conversations for a user.

**Query Parameters:**
- `userId`: User ID to fetch conversations for

**Response:**
```json
{
  "success": true,
  "conversations": [...]
}
```

#### `/api/messages` (POST)
Sends a new message.

**Request Body:**
```json
{
  "senderId": "string",
  "senderName": "string",
  "senderType": "volunteer" | "ngo",
  "receiverId": "string",
  "receiverName": "string",
  "receiverType": "volunteer" | "ngo",
  "message": "string"
}
```

#### `/api/messages` (GET)
Fetches messages for a conversation.

**Query Parameters:**
- `conversationId`: Conversation ID to fetch messages for

#### `/api/messages` (PUT)
Marks messages as read.

**Request Body:**
```json
{
  "conversationId": "string",
  "userId": "string"
}
```

### Socket.IO Events

#### Client → Server:
- `message:send`: Send a message to another user
- `typing:start`: Notify other user that current user is typing
- `typing:stop`: Notify other user that current user stopped typing
- `message:read`: Mark messages as read

#### Server → Client:
- `message:receive`: Receive a new message
- `message:sent`: Confirmation that message was sent
- `typing:show`: Other user is typing
- `typing:hide`: Other user stopped typing

### Auto-Open Mechanism

Both `MessagingCenter.tsx` and `Chat.tsx` implement auto-open functionality:

```typescript
useEffect(() => {
  const openConvId = localStorage.getItem('openConversation')
  if (openConvId && conversations.length > 0) {
    const convToOpen = conversations.find(c => c.conversationId === openConvId)
    if (convToOpen) {
      setSelectedConversation(convToOpen)
    }
    localStorage.removeItem('openConversation')
  }
}, [conversations])
```

**How it works:**
1. When Message button is clicked, conversation ID is stored in localStorage
2. User is redirected to Messages/Chat section
3. useEffect checks for `openConversation` in localStorage
4. If found, automatically selects and opens that conversation
5. localStorage is cleared after opening

## Message Button Availability

### NGO Side (ApplicationManagement):
- **Pending Tab**: Accept, Reject, and Message buttons
- **Accepted Tab**: Message button only (full width)
- **Rejected Tab**: Message button only (full width)

### Volunteer Side (MyApplications):
- Message button available for all applications regardless of status
- Located in Actions column of the table

## Database Models

### Message Model:
```typescript
{
  conversationId: string
  senderId: string
  senderName: string
  senderType: 'volunteer' | 'ngo'
  receiverId: string
  receiverName: string
  receiverType: 'volunteer' | 'ngo'
  message: string
  timestamp: Date
  read: boolean
}
```

### Conversation Model:
```typescript
{
  conversationId: string
  participants: [{
    userId: string
    userName: string
    userType: 'volunteer' | 'ngo'
  }]
  lastMessage: string
  lastMessageTime: Date
  unreadCount: {
    [userId: string]: number
  }
}
```

## Running the Application

The application uses a custom Next.js server with Socket.IO integration:

```bash
npm run dev
```

This starts the server defined in `server.js` which includes Socket.IO support.

## Testing the Messaging System

### Test Flow 1: NGO Messages Volunteer
1. Log in as NGO
2. Go to Application Management
3. Click Message on any application
4. Verify redirect to Messages section
5. Verify conversation auto-opens
6. Send a message
7. Log in as that volunteer
8. Go to Chat section
9. Verify message appears in real-time

### Test Flow 2: Volunteer Messages NGO
1. Log in as Volunteer
2. Go to My Applications
3. Click Message on any application
4. Verify redirect to Chat section
5. Verify conversation auto-opens
6. Send a message
7. Log in as that NGO
8. Go to Messages section
9. Verify message appears in real-time

## Troubleshooting

### Messages not appearing in real-time:
- Ensure `npm run dev` is running (not `next dev`)
- Check browser console for Socket.IO connection errors
- Verify MongoDB connection in `.env.local`

### Conversation not auto-opening:
- Check browser console for errors
- Verify localStorage has `openConversation` key before redirect
- Ensure conversations are loaded before auto-open effect runs

### Unread counts not updating:
- Verify `message:read` socket event is being emitted
- Check that PUT request to `/api/messages` is successful
- Ensure conversations are refetched after marking as read

## Future Enhancements
- File/image sharing
- Message reactions
- Voice messages
- Video calls
- Message search
- Conversation archiving
- Push notifications
