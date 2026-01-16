import { Message as MessageType } from '../types';
import { User, Bot } from 'lucide-react';
import { cn } from '../../lib/utils';

interface MessageProps {
  message: MessageType;
}

export const Message = ({ message }: MessageProps) => {
  const isUser = message.sender === 'user';
  
  return (
    <div
      className={cn(
        "flex gap-3 p-4 rounded-lg transition-all duration-300 hover:bg-gray-50 dark:hover:bg-gray-800/50",
        isUser && "flex-row-reverse"
      )}
    >
      <div
        className={cn(
          "flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center",
          isUser 
            ? "bg-blue-500 text-white" 
            : "bg-gradient-to-br from-purple-500 to-pink-500 text-white"
        )}
      >
        {isUser ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
      </div>
      
      <div
        className={cn(
          "max-w-[70%] space-y-1",
          isUser && "text-right"
        )}
      >
        <div
          className={cn(
            "inline-block px-4 py-2 rounded-2xl text-sm leading-relaxed",
            isUser
              ? "bg-blue-500 text-white rounded-br-sm"
              : "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-bl-sm"
          )}
        >
          {message.text}
        </div>
        <div className="text-xs text-gray-500 dark:text-gray-400 px-1">
          {message.timestamp.toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </div>
      </div>
    </div>
  );
};