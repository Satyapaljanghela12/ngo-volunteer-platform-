# NGO to Volunteer Messaging Guide

## How It Works

### Step 1: NGO Views Applications
The NGO navigates to **Application Management** and sees a list of volunteer applications. Each application card displays:
- **Volunteer Name** (e.g., "John Doe")
- Volunteer Email
- Opportunity Title
- Skills
- Application Message
- Status (Pending/Accepted/Rejected)

### Step 2: NGO Clicks Message Button
The NGO can click the **Message** button on any application:
- **Pending Tab**: Message button appears alongside Accept/Reject buttons
- **Accepted Tab**: Message button appears full-width (primary action)
- **Rejected Tab**: Message button appears full-width (primary action)

### Step 3: Conversation Creation
When the Message button is clicked, the system:

1. **Validates Data**:
   ```javascript
   {
     volunteerId: "abc123",
     volunteerName: "John Doe",
     volunteerEmail: "john@example.com"
   }
   ```

2. **Creates/Finds Conversation**:
   - Sends POST request to `/api/conversations/create`
   - Passes NGO info (from localStorage) and volunteer info (from application)
   - Creates unique conversation ID: `[ngoId]_[volunteerId]` (sorted alphabetically)

3. **Stores Conversation Data**:
   ```javascript
   {
     conversationId: "abc123_xyz789",
     participants: [
       { userId: "xyz789", userName: "Green Earth NGO", userType: "ngo" },
       { userId: "abc123", userName: "John Doe", userType: "volunteer" }
     ],
     lastMessage: "",
     lastMessageTime: Date,
     unreadCount: { "xyz789": 0, "abc123": 0 }
   }
   ```

### Step 4: Redirect to Messages
- Conversation ID is stored in localStorage: `openConversation`
- NGO is redirected to **Messages** section
- Success toast appears: "Opening chat with John Doe"

### Step 5: Auto-Open Conversation
The MessagingCenter component:

1. **Fetches all conversations** for the NGO
2. **Checks localStorage** for `openConversation` key
3. **Finds matching conversation** by conversationId
4. **Auto-selects and opens** that conversation
5. **Displays volunteer name** in:
   - Conversation list (left sidebar)
   - Chat header (top of chat area)
   - Message bubbles

### Step 6: Real-Time Messaging
NGO can now:
- Send messages to the volunteer
- See typing indicators when volunteer is typing
- View message history
- See unread message counts
- Search conversations by volunteer name

## Data Flow Diagram

```
Application Card (John Doe)
         ↓
   [Message Button]
         ↓
   handleMessage(app)
         ↓
   Validate: app.volunteerId, app.volunteerName
         ↓
   POST /api/conversations/create
   {
     user1Id: ngoId,
     user1Name: "Green Earth NGO",
     user1Type: "ngo",
     user2Id: app.volunteerId,
     user2Name: app.volunteerName,  ← "John Doe"
     user2Type: "volunteer"
   }
         ↓
   MongoDB: conversations collection
   {
     conversationId: "abc123_xyz789",
     participants: [
       { userId: ngoId, userName: "Green Earth NGO", userType: "ngo" },
       { userId: volunteerId, userName: "John Doe", userType: "volunteer" }
     ]
   }
         ↓
   localStorage.setItem('openConversation', conversationId)
         ↓
   setActiveSection('messages')
         ↓
   MessagingCenter loads
         ↓
   Fetch conversations from MongoDB
         ↓
   Find conversation with conversationId
         ↓
   Display "John Doe" in conversation list
         ↓
   Auto-open conversation
         ↓
   Display "John Doe" in chat header
         ↓
   Ready to send messages!
```

## Volunteer Name Display Locations

### 1. Application Management
```jsx
<h3 className="text-lg font-bold text-gray-900">
  {app.volunteerName}  {/* "John Doe" */}
</h3>
```

### 2. Message Button Toast
```javascript
showToast('success', `Opening chat with ${application.volunteerName}`)
// "Opening chat with John Doe"
```

### 3. Conversation List (MessagingCenter)
```jsx
<h3 className="font-semibold text-gray-900 truncate">
  {otherParticipant?.userName}  {/* "John Doe" */}
</h3>
```

### 4. Chat Header (MessagingCenter)
```jsx
<h3 className="font-bold text-gray-900">
  {selectedConversation.participants.find(p => p.userId !== currentUser.id)?.userName}
  {/* "John Doe" */}
</h3>
```

### 5. Avatar Initial (MessagingCenter)
```jsx
<div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full">
  {otherParticipant?.userName.charAt(0).toUpperCase()}
  {/* "J" */}
</div>
```

## Debugging

### Console Logs Added

**ApplicationManagement.tsx** - When Message button is clicked:
```javascript
console.log('Creating conversation with:', {
  ngo: { id: currentUser.id, name: currentUser.name },
  volunteer: { id: application.volunteerId, name: application.volunteerName }
})
```

**MessagingCenter.tsx** - When checking for auto-open:
```javascript
console.log('Checking for conversation to open:', openConvId)
console.log('Available conversations:', conversations)
console.log('Found conversation to open:', convToOpen)
console.log('Auto-opened conversation with:', convToOpen.participants)
```

### How to Test

1. **Log in as NGO**
2. **Go to Application Management**
3. **Open browser console** (F12)
4. **Click Message button** on any application
5. **Check console logs**:
   - Should see: "Creating conversation with: { ngo: {...}, volunteer: {...} }"
   - Should see volunteer name in the volunteer object
6. **Verify redirect** to Messages section
7. **Check console logs again**:
   - Should see: "Checking for conversation to open: [conversationId]"
   - Should see: "Available conversations: [...]"
   - Should see: "Found conversation to open: {...}"
   - Should see: "Auto-opened conversation with: [participants array]"
8. **Verify UI**:
   - Volunteer name appears in conversation list
   - Volunteer name appears in chat header
   - Volunteer initial appears in avatar

### Common Issues

**Issue**: Volunteer name shows as "undefined"
**Solution**: Check that application object has `volunteerName` field

**Issue**: Conversation doesn't auto-open
**Solution**: Check that `openConversation` is in localStorage before redirect

**Issue**: Conversation list is empty
**Solution**: Ensure conversation was created successfully in MongoDB

**Issue**: Wrong volunteer name displayed
**Solution**: Verify that `otherParticipant` is correctly filtered (not showing NGO's own name)

## API Endpoints Used

### 1. GET /api/applications?ngoId={ngoId}
Fetches all applications for the NGO, including:
- `volunteerName`
- `volunteerId`
- `volunteerEmail`
- `volunteerSkills`

### 2. POST /api/conversations/create
Creates or retrieves conversation:
```json
{
  "user1Id": "ngoId",
  "user1Name": "NGO Name",
  "user1Type": "ngo",
  "user2Id": "volunteerId",
  "user2Name": "Volunteer Name",
  "user2Type": "volunteer"
}
```

### 3. GET /api/conversations?userId={ngoId}
Fetches all conversations for the NGO, including participant names

### 4. POST /api/messages
Sends a message in the conversation

## Summary

The volunteer name is properly:
1. ✅ Fetched from the applications API
2. ✅ Displayed in the application card
3. ✅ Passed to the conversation creation API
4. ✅ Stored in the conversation participants array
5. ✅ Displayed in the conversation list
6. ✅ Displayed in the chat header
7. ✅ Used for avatar initials
8. ✅ Shown in toast notifications

The entire flow ensures that the volunteer's name is consistently displayed throughout the messaging experience.
