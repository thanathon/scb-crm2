'use client'

import React, { useState, useRef, useEffect } from 'react'
// import { Icon } from '@/components/ui/Icon'

interface Message {
  id: string
  text: string
  isUser: boolean
  timestamp: Date
}

interface ChatAssistantProps {
  className?: string
}

const ChatAssistant: React.FC<ChatAssistantProps> = ({ className = '' }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm your SCBx Assistant. I can help you search for customers, check lead status, or answer questions about our products. How can I help you today?",
      isUser: false,
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const handleToggleChat = () => {
    setIsOpen(!isOpen)
  }

  const handleCloseChat = () => {
    setIsOpen(false)
  }

  const generateBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase()
    
    if (message.includes('customer') || message.includes('search')) {
      return "I can help you search for customers. Please provide a name, phone number, or policy number."
    } else if (message.includes('lead')) {
      return "For lead status inquiries, I can check the current status and next actions. What lead would you like to check?"
    } else if (message.includes('product') || message.includes('insurance')) {
      return "I can provide information about our insurance products including Health, Motor, Life, and Travel insurance. Which product interests you?"
    } else if (message.includes('hello') || message.includes('hi')) {
      return "Hello! How can I assist you today? I can help with customer searches, lead status, or product information."
    } else if (message.includes('help')) {
      return "I'm here to help! You can ask me about:\n• Customer information and searches\n• Lead status and updates\n• Product details and recommendations\n• Policy information"
    } else {
      return "I'm here to help! You can ask me about customer information, lead status, or product details. What would you like to know?"
    }
  }

  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue.trim(),
      isUser: true,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    // Simulate bot response delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateBotResponse(userMessage.text),
        isUser: false,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botResponse])
      setIsTyping(false)
    }, 1000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage()
    }
  }

  const handleQuickAction = (action: string) => {
    setInputValue(action)
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }

  return (
    <div className={`fixed bottom-6 right-6 z-50 ${className}`}>
      {/* Chat Widget */}
      {isOpen && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 w-80 h-96 mb-4 flex flex-col animate-in slide-in-from-bottom-2 duration-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white p-4 rounded-t-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">🤖</span>
                </div>
                <div>
                  <h4 className="font-semibold">SCBx Assistant</h4>
                  <p className="text-xs opacity-90">Online</p>
                </div>
              </div>
              <button
                onClick={handleCloseChat}
                className="text-white hover:text-gray-200 transition-colors"
                aria-label="Close chat"
              >
                <span className="text-lg">×</span>
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-start space-x-2 ${message.isUser ? 'justify-end' : ''}`}
              >
                {message.isUser ? (
                  <>
                    <div className="bg-purple-600 text-white rounded-2xl p-3 max-w-xs">
                      <p className="text-sm whitespace-pre-line">{message.text}</p>
                    </div>
                    <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-gray-600 text-xs">👤</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs">🤖</span>
                    </div>
                    <div className="bg-gray-100 rounded-2xl p-3 max-w-xs">
                      <p className="text-sm whitespace-pre-line">{message.text}</p>
                    </div>
                  </>
                )}
              </div>
            ))}
            
            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-start space-x-2">
                <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs">🤖</span>
                </div>
                <div className="bg-gray-100 rounded-2xl p-3">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center space-x-2">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 border border-gray-200 rounded-2xl px-4 py-2 text-sm focus:outline-none focus:border-purple-600 transition-colors"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                aria-label="Send message"
              >
                <span className="text-sm">✈️</span>
              </button>
            </div>
            
            {/* Quick Actions */}
            <div className="flex items-center space-x-2 mt-2">
              <button
                onClick={() => handleQuickAction('Search customer')}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs hover:bg-gray-200 transition-colors"
              >
                Search customer
              </button>
              <button
                onClick={() => handleQuickAction('Lead status')}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs hover:bg-gray-200 transition-colors"
              >
                Lead status
              </button>
              <button
                onClick={() => handleQuickAction('Product info')}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs hover:bg-gray-200 transition-colors"
              >
                Product info
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={handleToggleChat}
        className="w-14 h-14 bg-gradient-to-r from-purple-600 to-purple-800 text-white rounded-full shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center group"
        aria-label={isOpen ? 'Close chat assistant' : 'Open chat assistant'}
      >
        <span className="text-2xl transition-transform group-hover:scale-110">
          {isOpen ? '×' : '💬'}
        </span>
      </button>
    </div>
  )
}

export default ChatAssistant
