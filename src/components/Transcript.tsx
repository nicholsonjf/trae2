import React, { useRef, useEffect } from 'react';
import { Copy, RotateCcw, Clock } from 'lucide-react';
import { TranscriptProps, ChatMessage } from '../types';

export function Transcript({ messages, onRetry, onCopy }: TranscriptProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const handleCopyMessage = async (message: ChatMessage) => {
    try {
      await navigator.clipboard.writeText(message.text);
      onCopy(message.id);
    } catch (error) {
      console.error('Failed to copy message:', error);
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = message.text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      onCopy(message.id);
    }
  };

  if (messages.length === 0) {
    return (
      <div className="flex-1 p-6">
        <div className="mx-auto max-w-2xl">
          <div className="card">
            <div className="flex h-64 items-center justify-center">
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
                  <Clock className="h-6 w-6 text-gray-400" />
                </div>
                <h3 className="mb-2 text-lg font-medium text-gray-900 dark:text-white">
                  No conversation yet
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Start a voice session to see your conversation history here
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-6">
      <div className="mx-auto max-w-2xl">
        <div className="card">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Conversation
            </h2>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {messages.length} message{messages.length !== 1 ? 's' : ''}
            </div>
          </div>
          
          <div 
            ref={scrollRef}
            className="scrollbar-thin max-h-96 space-y-4 overflow-y-auto"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className="group max-w-xs">
                  {/* Message Bubble */}
                  <div
                    className={`message-bubble ${
                      message.role === 'user' ? 'user' : 'assistant'
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words">
                      {message.text}
                    </p>
                  </div>
                  
                  {/* Message Actions */}
                  <div className="mt-1 flex items-center justify-between opacity-0 transition-opacity group-hover:opacity-100">
                    <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
                      <Clock className="h-3 w-3" />
                      <span>{formatTime(message.at)}</span>
                    </div>
                    
                    <div className="flex items-center space-x-1">
                      <button
                        onClick={() => handleCopyMessage(message)}
                        className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300"
                        title="Copy message"
                        aria-label={`Copy message: ${message.text.substring(0, 50)}...`}
                      >
                        <Copy className="h-3 w-3" />
                      </button>
                      
                      {message.role === 'assistant' && (
                        <button
                          onClick={() => onRetry(message.id)}
                          className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300"
                          title="Retry message"
                          aria-label={`Retry message: ${message.text.substring(0, 50)}...`}
                        >
                          <RotateCcw className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}