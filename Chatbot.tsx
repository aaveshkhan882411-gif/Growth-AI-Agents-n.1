'use client'

import { useState, useRef, useEffect } from 'react'
import { MessageCircle, Send, X, Bot } from 'lucide-react'

type Message = {
  role: 'bot' | 'user'
  content: string
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', content: "Hello! I'm your GrowthAI Assistant. How can I help you grow your business today?" }
  ])
  const [input, setInput] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return

    const newMessages = [...messages, { role: 'user' as const, content: input }]
    setMessages(newMessages)
    setInput('')

    // Simple bot logic for demo
    setTimeout(() => {
      let reply = "That sounds interesting! For that kind of scale, I'd recommend our Enterprise System. It includes unlimited agents and full customization."
      if (input.toLowerCase().includes('help') || input.toLowerCase().includes('support')) {
        reply = "Our AI Support Agents can handle 90% of your customer queries instantly. Would you like to see how it works?"
      } else if (input.toLowerCase().includes('price') || input.toLowerCase().includes('cost')) {
        reply = "We have plans starting from $1,500/month. Which business goal are you focusing on?"
      }
      setMessages([...newMessages, { role: 'bot', content: reply }])
    }, 1000)
  }

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      {isOpen ? (
        <div className="bg-white w-[350px] md:w-[400px] h-[500px] rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
          <div className="bg-blue-600 p-4 text-white flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Bot className="w-6 h-6" />
              <span className="font-bold">GrowthAI Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)}><X className="w-6 h-6" /></button>
          </div>
          
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl ${m.role === 'user' ? 'bg-blue-600 text-white' : 'bg-white text-slate-800 shadow-sm border border-slate-100'}`}>
                  {m.content}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t bg-white flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask me anything..."
              className="flex-1 outline-none text-slate-700"
            />
            <button onClick={handleSend} className="text-blue-600 hover:scale-110 transition-transform">
              <Send className="w-6 h-6" />
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 text-white p-4 rounded-full shadow-lg hover:scale-110 transition-all group"
        >
          <MessageCircle className="w-8 h-8 group-hover:rotate-12 transition-transform" />
        </button>
      )}
    </div>
  )
}
