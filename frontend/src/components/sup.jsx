import React, { useState } from 'react';

const SupportPage = ({ onClose }) => {
  // loading state එක අයින් කළා - කෙලින්ම UI එක පෙන්වන්න
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([
    { role: 'bot', text: 'Hi! I am BrandDex AI. How can I help you today?' }
  ]);

  // FAQ Section State
  const [activeFaq, setActiveFaq] = useState(null);

  const faqs = [
    {
      question: 'How to track my order?',
      answer: 'You can track your order by visiting the "Orders" section in your profile. Once your package is shipped, a tracking number will be provided, and you can see the real-time status of your delivery.'
    },
    {
      question: 'What are the Payment Methods?',
      answer: 'We accept various payment methods including Credit/Debit Cards (Visa, MasterCard), KOKO, Mintpay, and Cash on Delivery (COD) for selected areas.'
    },
    {
      question: 'What is the Refund Policy?',
      answer: 'If you are not satisfied with your purchase, you can request a refund within 7 days of delivery. The item must be unused and in its original packaging.'
    }
  ];

  const handleSendMessage = () => {
    if (!chatMessage.trim()) return;
    
    const newHistory = [...chatHistory, { role: 'user', text: chatMessage }];
    setChatHistory(newHistory);
    setChatMessage("");

    // Fake Bot Response
    setTimeout(() => {
      setChatHistory(prev => [...prev, { 
        role: 'bot', 
        text: "Thank you for reaching out. Our team is currently reviewing your query. You will be notified shortly." 
      }]);
    }, 1500);
  };

  // --- ACTUAL SUPPORT PAGE (කෙලින්ම UI එකට යයි) ---
  return (
    <div className="fixed inset-0 bg-gray-50 z-[3000] overflow-y-auto font-sans animate-in fade-in duration-500">
      
      {/* --- HEADER --- */}
      <div className="bg-white border-b sticky top-0 z-50 p-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-gray-100 rounded-full transition-all text-gray-800 active:scale-90"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h1 className="text-xl font-black text-gray-900 tracking-tight uppercase">Support Center</h1>
            <p className="text-[10px] text-green-600 font-bold uppercase tracking-widest flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></span> Online
            </p>
          </div>
        </div>
        <a href="tel:+94712345678" className="bg-orange-600 text-white px-5 py-2 rounded-full font-black text-xs uppercase tracking-widest hover:bg-black transition-all active:scale-95 shadow-lg shadow-orange-200">
          Call Help
        </a>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-8 pb-24">
        
        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          <div className="bg-white p-6 rounded-[28px] shadow-sm border border-gray-100 flex items-center gap-5 hover:border-orange-200 transition-all group">
            <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-all duration-300">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">24/7 Hotline</p>
              </div>
              <p className="text-lg font-black text-gray-900 tracking-tight">+94 112 456 789</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-[28px] shadow-sm border border-gray-100 flex items-center gap-5 hover:border-blue-200 transition-all group">
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Email Support</p>
              <p className="text-lg font-black text-gray-900 tracking-tight">help@branddex.lk</p>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="space-y-4">
          <h3 className="text-sm font-black text-gray-400 px-2 uppercase tracking-[0.2em]">Common Questions</h3>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm transition-all">
                <button 
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full p-5 flex justify-between items-center hover:bg-gray-50 transition-all text-left"
                >
                  <span className="text-gray-800 font-bold text-sm leading-tight">{faq.question}</span>
                  <div className={`p-1 rounded-full transition-all duration-300 ${activeFaq === i ? 'bg-orange-100 rotate-180' : 'bg-gray-50'}`}>
                    <svg className="w-4 h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>
                <div className={`transition-all duration-300 ease-in-out overflow-hidden ${activeFaq === i ? 'max-h-40 border-t border-gray-50' : 'max-h-0'}`}>
                  <div className="p-5 text-gray-500 text-sm leading-relaxed bg-gray-50/50">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Chat Interface */}
        <div className="bg-white rounded-[32px] shadow-2xl overflow-hidden flex flex-col h-[550px] border border-gray-100">
          <div className="bg-gray-900 p-5 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center font-black text-sm">BD</div>
              <div>
                <p className="font-black text-sm uppercase tracking-tight">BrandDex AI</p>
                <p className="text-[10px] text-green-400 font-bold">Always Online</p>
              </div>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50/50">
            {chatHistory.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-[22px] text-[13px] font-medium leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-orange-600 text-white rounded-tr-none' 
                    : 'bg-white text-gray-700 rounded-tl-none border border-gray-100'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-white border-t flex gap-3 items-center">
            <input 
              type="text" 
              value={chatMessage}
              onChange={(e) => setChatMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask us anything..." 
              className="flex-1 bg-gray-100 rounded-2xl px-5 py-3.5 outline-none focus:ring-2 focus:ring-orange-500/20 text-sm text-gray-800 transition-all"
            />
            <button 
              onClick={handleSendMessage}
              className="bg-gray-900 text-white p-3.5 rounded-2xl hover:bg-orange-600 transition-all active:scale-90 shadow-lg"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SupportPage;