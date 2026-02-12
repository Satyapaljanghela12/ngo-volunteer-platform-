import { MessageCircle, Users } from 'lucide-react'

interface ChatPreviewProps {
  showAll?: boolean
}

export default function ChatPreview({ showAll = false }: ChatPreviewProps) {
  const chats = [
    {
      id: 1,
      type: 'ngo',
      name: 'Green Earth NGO',
      lastMessage: 'Thanks for joining the cleanup drive! Meet at 9 AM sharp.',
      time: '2 min ago',
      unread: 2,
      avatar: '🌱'
    },
    {
      id: 2,
      type: 'group',
      name: 'Teaching Camp Volunteers',
      lastMessage: 'Sarah: Looking forward to tomorrow!',
      time: '15 min ago',
      unread: 0,
      avatar: '👥'
    },
    {
      id: 3,
      type: 'ngo',
      name: 'Hope Kitchen',
      lastMessage: 'Your application has been accepted. Welcome aboard!',
      time: '1 hour ago',
      unread: 1,
      avatar: '🍽️'
    },
    {
      id: 4,
      type: 'group',
      name: 'Beach Cleanup Team',
      lastMessage: 'Mike: Don\'t forget to bring gloves!',
      time: '3 hours ago',
      unread: 0,
      avatar: '🏖️'
    }
  ]

  const displayChats = showAll ? chats : chats.slice(0, 3)

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Recent Chats</h2>
        {!showAll && (
          <button className="text-primary-700 hover:text-primary-800 text-sm font-medium">
            View All
          </button>
        )}
      </div>
      
      <div className="space-y-3">
        {displayChats.map((chat) => (
          <div key={chat.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
            <div className="relative">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-lg">
                {chat.avatar}
              </div>
              {chat.type === 'group' && (
                <Users className="absolute -bottom-1 -right-1 h-4 w-4 bg-primary-700 text-white rounded-full p-0.5" />
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-medium text-gray-900 truncate">{chat.name}</h3>
                <span className="text-xs text-gray-500">{chat.time}</span>
              </div>
              <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
            </div>
            
            {chat.unread > 0 && (
              <div className="bg-primary-700 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {chat.unread}
              </div>
            )}
          </div>
        ))}
      </div>
      
      {!showAll && (
        <div className="text-center mt-4">
          <button className="flex items-center justify-center space-x-2 w-full py-2 text-primary-700 hover:text-primary-800 font-medium">
            <MessageCircle className="h-4 w-4" />
            <span>Open Full Chat</span>
          </button>
        </div>
      )}
    </div>
  )
}