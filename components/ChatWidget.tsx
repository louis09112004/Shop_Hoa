import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, ShoppingCart, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../contexts/StoreContext';
import { generateBotResponse } from '../services/geminiService';
import { ChatMessage, Flower } from '../types'; // Import đúng kiểu Flower từ file types của bạn

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      text: 'Chào bạn! Thiên Flower có rất nhiều hoa đẹp theo mùa. Bạn đang tìm hoa gì ạ?',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [addedId, setAddedId] = useState<string | null>(null); 
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const { availableFlowers, addToCart } = useStore();
  const navigate = useNavigate();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const botResponseText = await generateBotResponse(userMsg.text, availableFlowers);
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: botResponseText,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToCartQuick = (e: React.MouseEvent, product: any) => {
    e.stopPropagation(); 
    addToCart(product);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 2000);
  };

  // Hàm tìm sản phẩm thông minh
  const findProductByUrl = (url: string) => {
    if (!availableFlowers || availableFlowers.length === 0) return null;
    let found = availableFlowers.find(f => f.imageUrl === url || url.includes(f.imageUrl) || f.imageUrl.includes(url));
    if (!found) {
        const urlFileName = url.split('/').pop()?.split('?')[0]; 
        if (urlFileName && urlFileName.length > 4) {
            found = availableFlowers.find(f => f.imageUrl.includes(urlFileName));
        }
    }
    return found;
  };

  const handleImageClick = (imgUrl: string) => {
    const foundProduct = findProductByUrl(imgUrl);
    if (foundProduct) {
      navigate(`/product/${foundProduct.id}`);
      setIsOpen(false);
    } else {
      window.open(imgUrl, '_blank');
    }
  };

  const renderMessageContent = (text: string) => {
    return text.split('\n').map((line, index) => {
      const urlRegex = /(https?:\/\/[^\s]+)|([a-zA-Z0-9-_/.]+\.(jpg|jpeg|png|webp|gif))/gi;
      const match = line.match(urlRegex);
      
      if (match) {
        let url = match[0].replace(/[).,;]+$/, '');
        const product = findProductByUrl(url);
        const isImageFile = /\.(jpg|jpeg|png|webp|gif)$/i.test(url);

        if (product) {
            // Ép kiểu về Flower để TypeScript hiểu đúng các trường trong file types.ts của bạn
            const p = product as Flower; 

            return (
              <div key={index} className="mt-3 mb-3 p-2 bg-gray-50 rounded-xl border border-gray-100 shadow-sm animate-fade-in">
                <div 
                  className="relative cursor-pointer overflow-hidden rounded-lg group"
                  onClick={() => handleImageClick(url)}
                >
                  <img 
                    src={url} 
                    alt={p.name} 
                    className="w-full h-32 object-cover hover:scale-105 transition-transform duration-300"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 bg-white/90 text-xs px-2 py-1 rounded shadow-sm font-medium">Xem chi tiết</span>
                  </div>
                </div>

                <div className="mt-2 flex items-end justify-between gap-2">
                    <div className="flex flex-col gap-1 w-full">
                        <span className="text-xs font-bold text-gray-700 line-clamp-1">{p.name}</span>
                        <span className="text-xs font-bold text-red-500">
                           {p.price.toLocaleString('vi-VN')}đ
                        </span>

                        {/* 👇 HIỂN THỊ MÙA & ĐỘ TƯƠI (Theo đúng file types.ts) */}
                        <div className="flex flex-wrap gap-1">
                           {/* Hiển thị Mùa */}
                           <span className="text-[10px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded border border-blue-100 font-medium whitespace-nowrap">
                             🌸 Mùa: {p.season}
                           </span>
                           
                           {/* Hiển thị Độ tươi (Thay cho ngày) */}
                           <span className="text-[10px] bg-green-50 text-green-600 px-1.5 py-0.5 rounded border border-green-100 font-medium whitespace-nowrap">
                             ✨ Tươi: {p.freshnessDuration}
                           </span>
                        </div>
                    </div>
                    
                    {/* Nút Thêm giỏ hàng */}
                    <button 
                      onClick={(e) => handleAddToCartQuick(e, product)}
                      className={`flex items-center justify-center w-8 h-8 rounded-full transition-all shadow-sm active:scale-95 shrink-0 ${
                        addedId === product.id 
                          ? 'bg-green-500 text-white' 
                          : 'bg-primary text-white hover:bg-pink-700'
                      }`}
                    >
                      {addedId === product.id ? <Check size={14} /> : <ShoppingCart size={14} />}
                    </button>
                </div>
              </div>
            );
        }

        if (isImageFile) {
             return (
              <div key={index} className="mt-2 mb-2">
                <img 
                    src={url} 
                    alt="Minh họa" 
                    className="w-full h-32 object-cover rounded-lg border border-gray-200"
                    onClick={() => window.open(url, '_blank')} 
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              </div>
            );
        }
        
        return <p key={index} className="mb-1 leading-relaxed break-words text-gray-700">{line}</p>;
      }

      if (line.trim() === '') return null;
      return <p key={index} className="mb-1 leading-relaxed break-words text-gray-700">{line}</p>;
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-primary hover:bg-pink-600 text-white rounded-full p-4 shadow-lg transition-transform hover:scale-110 flex items-center justify-center animate-bounce-subtle"
        >
          <MessageCircle size={28} />
        </button>
      )}

      {isOpen && (
        <div className="bg-white rounded-2xl shadow-2xl w-80 sm:w-96 flex flex-col border border-gray-200 overflow-hidden h-[500px] animate-fade-in-up">
          <div className="bg-primary text-white p-4 flex justify-between items-center shadow-md">
            <div className="flex items-center space-x-2">
              <Bot size={20} />
              <span className="font-bold">Trợ lý Thiên Flower</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded-full"><X size={20} /></button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.sender === 'bot' && <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20"><Bot size={16} className="text-primary"/></div>}
                
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm shadow-sm ${
                  msg.sender === 'user' ? 'bg-primary text-white rounded-br-none' : 'bg-white text-gray-800 border border-gray-100 rounded-bl-none'
                }`}>
                  {msg.sender === 'bot' ? renderMessageContent(msg.text) : msg.text}
                </div>

                {msg.sender === 'user' && <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center shrink-0"><User size={16} className="text-gray-600"/></div>}
              </div>
            ))}
            {isLoading && (
               <div className="flex justify-start ml-10">
                 <div className="bg-gray-100 px-3 py-1 rounded-full text-xs text-gray-400 animate-pulse">Đang nhập...</div>
               </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-3 bg-white border-t flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Hỏi về hoa..."
              className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
            />
            <button onClick={handleSend} disabled={isLoading || !input.trim()} className="bg-primary text-white p-2 rounded-full hover:bg-pink-600 shadow-sm disabled:bg-gray-300">
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatWidget;