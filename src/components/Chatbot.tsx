import React, { useState } from "react";

const chatbotReplies = {
 
  "hello": "Hi! Welcome to our Digital Marketing & SEO Agency 👋 How can I assist you today?",

  "seo": "We provide complete SEO services including On-Page SEO, Off-Page SEO, Technical SEO & Local SEO.",
  "seo services": "We offer complete SEO services to help you rank higher on Google.",
  "digital marketing": "We provide full digital marketing services including SEO, Google Ads, Meta Ads & Content Marketing.",
  "services": "Our services include SEO, Social Media Marketing, Google Ads, Website Design, and Branding.",

  "price": "Our SEO packages start from ₹4,999/month depending on your business needs.",
  "pricing": "Our SEO pricing starts from ₹4,999/month. Want a custom plan?",
  "cost": "SEO cost starts from ₹4,999/month.",

  "location": "We are based in Surat, Gujarat.",
  "where are you": "We are located in Surat, Gujarat.",
  "office": "Our office is in Surat, Gujarat.",

  "contact": "You can contact us at +91 123 123 123 or message us here anytime.",
  "phone": "You can reach us at +91 XXXXX XXXXX.",
  "call": "You can call us anytime at +91 XXXXX XXXXX.",
  "visit us":"https://www.instagram.com/designloom.studio?igsh=MWx3NDUwZHFkMHlk this is our instagram page"

  "services list": "SEO, Google Ads, Social Media Marketing, Branding, Website Development.",

  "google ads": "Yes! We manage high-ROI Google Ads campaigns.",
  "ads": "We run Google Ads & Meta Ads to get fast leads.",
  "facebook ads": "Yes! We manage Facebook & Instagram Ads.",

  "social media": "We handle complete social media management & ad campaigns.",
  "smm": "We provide professional Social Media Marketing services.",

  "website": "Yes! We create SEO-optimized & fast-loading websites.",
  "web design": "We offer modern and SEO-friendly website design.",

  "timing": "We are available from 10 AM to 7 PM, Monday to Saturday.",

  "thank you": "You're welcome! 😊 Let me know if you need anything else.",
  "thanks": "You're welcome! 😊 Happy to help!",


};

function getChatbotReply(message) {
  const msg = message.toLowerCase().trim();

  if (chatbotReplies[msg]) return chatbotReplies[msg];

  for (let key in chatbotReplies) {
    if (msg.includes(key)) return chatbotReplies[key];
  }

  return "Sorry, I didn’t understand that 🤔 Can you try again?";
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: "bot", text: "Hi! I’m your assistant 😊 How can I help you today?" }
  ]);

  // ⭐ Allow Hero Navbar to open chatbot
  // @ts-ignore
  window.openChatbot = () => setOpen(true);

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", text: input };
    const botMsg = { role: "bot", text: getChatbotReply(input) };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(true)}
        style={{
          position: "fixed",
          bottom: "25px",
          right: "25px",
          background: "linear-gradient(135deg,#7B2FF7,#4C6FFF)",
          color: "#fff",
          border: "none",
          borderRadius: "50%",
          width: "60px",
          height: "60px",
          fontSize: "26px",
          cursor: "pointer",
          boxShadow: "0px 6px 20px rgba(0,0,0,0.15)"
        }}
      >
        💬
      </button>

      {/* Chat Window */}
      {open && (
        <div
          style={{
            position: "fixed",
            bottom: "100px",
            right: "25px",
            width: "380px",
            height: "500px",
            background: "#fff",
            borderRadius: "20px",
            boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
            display: "flex",
            flexDirection: "column"
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: "15px",
              background: "linear-gradient(135deg,#7B2FF7,#4C6FFF)",
              color: "#fff",
              borderTopLeftRadius: "20px",
              borderTopRightRadius: "20px",
              fontSize: "18px",
              fontWeight: "600",
              display: "flex",
              justifyContent: "space-between"
            }}
          >
            Chat with Us
            <span
              onClick={() => setOpen(false)}
              style={{ cursor: "pointer", fontWeight: "bold" }}
            >
              ✖
            </span>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              padding: "15px",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: "12px"
            }}
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
                  background:
                    msg.role === "user"
                      ? "linear-gradient(135deg,#7B2FF7,#4C6FFF)"
                      : "#f0f0f0",
                  color: msg.role === "user" ? "#fff" : "#333",
                  padding: "10px 14px",
                  borderRadius: "16px",
                  maxWidth: "80%",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                }}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Input */}
          <div
            style={{
              padding: "12px",
              display: "flex",
              gap: "8px",
              borderTop: "1px solid #eee"
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              style={{
                flex: 1,
                padding: "12px",
                borderRadius: "12px",
                border: "1px solid #ddd",
                outline: "none",
                fontSize: "15px"
              }}
            />

            <button
              onClick={sendMessage}
              style={{
                padding: "0 18px",
                background: "linear-gradient(135deg,#7B2FF7,#4C6FFF)",
                color: "#fff",
                border: "none",
                borderRadius: "12px",
                cursor: "pointer",
                fontWeight: "600"
              }}
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}
