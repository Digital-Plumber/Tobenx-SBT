import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Bot, Send, X } from 'lucide-react';
import { TOBENX_CHAT_EVENT } from '../../utils/chatEvents';
import { WHATSAPP_NUMBER } from '../../config/contact';
import './TobenxChatWidget.css';

const QUICK_QUESTIONS = ['Website', 'AI automation', 'Marketing', 'Training', 'Jobs & hiring', 'Pricing'];

function getHandoffUrl(history = []) {
  const conversation = history
    .slice(-8)
    .map(({ from, text }) => `${from === 'user' ? 'Customer' : 'Tobenx assistant'}: ${text.slice(0, 180)}`)
    .join('\n');
  const message = `Hi Tobenx, I’d like some help.\n\n${conversation}`.slice(0, 1400);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function getReply(message) {
  const text = message.toLowerCase().replace(/[’']/g, '');
  const handoff = (reply) => ({ text: reply, handoff: true });

  if (/\b(hello|hi|hey|good morning|good afternoon|good evening)\b/.test(text)) {
    return { text: 'Hi there 👋 Welcome to Tobenx. What are you hoping to do? I can help with a website, automation, marketing, training, or hiring.' };
  }
  if (/\b(who are you|what can you do|help|services)\b/.test(text)) {
    return { text: 'I’m Tobenx’s website assistant. I can help you explore websites, online stores, AI automation, digital marketing, cloud services, training, and hiring. Tell me what you’re working on and I’ll suggest a useful next step.' };
  }
  if (/\b(thanks|thank you|thx)\b/.test(text)) {
    return { text: 'You’re welcome! If you have another question, just send it here. You can also chat with a Tobenx team member on WhatsApp.' };
  }
  if (/\b(price|pricing|cost|quote|budget|how much|expensive|cheap)\b/.test(text)) {
    return handoff('Pricing depends on the scope, features, and support you need, so I don’t want to guess at a figure. What are you looking to build, and do you have a budget range in mind? A Tobenx team member can discuss a quote with you on WhatsApp.');
  }
  if (/\b(clothing|clothes|fashion|apparel|boutique|dress|garment|shirt|shoes)\b/.test(text) && /\b(website|site|store|sell|online|shop)\b/.test(text)) {
    return { text: 'Great! Tobenx can help you set up a mobile-friendly clothing store where customers can browse products and place orders. Are you starting from scratch, and do you already have product photos and prices ready?' };
  }
  if (/\b(domain|web address|url)\b/.test(text)) {
    return { text: 'You can use a domain you already own or register a new one for your site. Do you have a domain name in mind, or would you like help choosing one?' };
  }
  if (/\b(payment|payments|pay|checkout|card|bank transfer|paystack|flutterwave)\b/.test(text)) {
    return { text: 'Payment options depend on your store setup and the countries you sell to. Which country are you based in, and where do you plan to sell? I can connect you with the team to confirm suitable providers.' };
  }
  if (/\b(delivery|shipping|ship|dispatch|fulfil|fulfill|logistics)\b/.test(text)) {
    return { text: 'Your store can present delivery information to customers, while the best shipping setup depends on your location and delivery partners. Where will you be shipping from, and which areas do you need to reach?' };
  }
  if (/\b(inventory|stock|size|sizes|colour|color|variants|product listing|products)\b/.test(text)) {
    return { text: 'Product listings can show the details shoppers need to choose what to buy. For clothing, that often means clear photos, prices, sizes, colours, and stock information. About how many products are you planning to list?' };
  }
  if (/\b(website|web site|web design|ecommerce|e-commerce|online store|shopify|site|store|sell online)\b/.test(text)) {
    return { text: 'Tobenx creates websites and online stores for businesses. We can shape the design, product pages, and buying journey around your goals. What do you plan to sell, and are you starting a new site or updating one you already have?' };
  }
  if (/\b(ai|automation|chatbot|artificial intelligence|workflow)\b/.test(text)) {
    return { text: 'AI and workflow automation can help reduce repetitive work in areas like customer support, bookings, sales, and content. Which task takes up the most time for your team, and what tools do you use today?' };
  }
  if (/\b(ads|advertising|marketing|social media|campaign|seo|instagram|tiktok|facebook|google)\b/.test(text)) {
    return { text: 'Tobenx offers digital marketing support across SEO, paid campaigns, and social growth. What is your main goal right now: more leads, more sales, or stronger brand awareness? Which channels are you using already?' };
  }
  if (/\b(academy|training|course|learn|class|certificate|skill)\b/.test(text)) {
    return { text: 'Tobenx Academy offers self-paced learning in areas such as coding, AI, design, and marketing, with career support. Which skill are you hoping to learn, and are you a beginner or building on experience?' };
  }
  if (/\b(job|career|vacancy|hiring|hire|freelancer|cv|resume|work)\b/.test(text)) {
    return { text: 'JobIn supports employers and job seekers with hiring, freelance matching, job listings, and CV tools. Are you looking to hire, find freelance work, or apply for a role?' };
  }
  if (/\b(cloud|hosting|infrastructure|backup|ssl|security)\b/.test(text)) {
    return { text: 'Tobenx can help with hosting and cloud infrastructure, including backups, SSL, and ongoing management. What are you hosting now, or what are you planning to launch?' };
  }
  if (/\b(time|timeline|long|duration|when|how soon|launch)\b/.test(text)) {
    return { text: 'The timeline depends on project scope and how ready the content and materials are. What are you hoping to launch, and do you have a target date? The team can confirm a realistic schedule.' };
  }
  if (/\b(human|person|someone|agent|representative|whatsapp|reach out|talk to|speak with|contact|team)\b/.test(text)) {
    return handoff('Of course. Tap below to open WhatsApp and chat with a Tobenx team member. Your recent messages will be included so you do not have to repeat yourself.');
  }
  return handoff('I’m not sure I have the right answer yet. Tell me what you’re trying to do, or open WhatsApp to ask a Tobenx team member. Your recent messages will be included.');
}

const initialMessages = [{
  id: 1,
  from: 'assistant',
  text: 'Hi, I’m the Tobenx assistant 👋 I can help you explore our services and find the right next step. What are you looking to do?',
}];

export default function TobenxChatWidget() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState(initialMessages);
  const inputRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => {
    const handleOpen = () => setOpen(true);
    window.addEventListener(TOBENX_CHAT_EVENT, handleOpen);
    return () => window.removeEventListener(TOBENX_CHAT_EVENT, handleOpen);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    inputRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, open]);

  function sendMessage(text) {
    const cleanText = text.trim();
    if (!cleanText) return;
    const userMessage = { id: Date.now(), from: 'user', text: cleanText };
    const conversation = [...messages, userMessage];
    const reply = { id: Date.now() + 1, from: 'assistant', ...getReply(cleanText), handoffHistory: conversation };
    setMessages([...conversation, reply]);
    setDraft('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage(draft);
  }

  return (
    <>
      {open && (
        <section className="tobenx-chat" role="dialog" aria-modal="false" aria-labelledby="tobenx-chat-title">
          <header className="tobenx-chat__header">
            <div className="tobenx-chat__identity">
              <span className="tobenx-chat__avatar"><Bot size={20} aria-hidden="true" /></span>
              <span>
                <strong id="tobenx-chat-title">Tobenx assistant</strong>
                <span className="tobenx-chat__status">Here to help</span>
              </span>
            </div>
            <button className="tobenx-chat__close" type="button" onClick={() => setOpen(false)} aria-label="Close chat">
              <X size={20} aria-hidden="true" />
            </button>
          </header>

          <div className="tobenx-chat__messages" aria-live="polite" aria-relevant="additions text">
            <p className="tobenx-chat__welcome">Ask a question or tell us what you need.</p>
            {messages.map((message) => (
              <div className={`tobenx-chat__message tobenx-chat__message--${message.from}`} key={message.id}>
                <p>{message.text}</p>
              </div>
            ))}
            {messages.length === 1 ? (
              <div className="tobenx-chat__quick-questions" aria-label="Suggested questions">
                {QUICK_QUESTIONS.map((question) => (
                  <button key={question} type="button" onClick={() => sendMessage(question)}>{question}</button>
                ))}
              </div>
            ) : (
              <a className="tobenx-chat__human-link" href={getHandoffUrl(messages)} target="_blank" rel="noopener noreferrer">
                Chat with a person on WhatsApp <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
            <div ref={endRef} />
          </div>

          <form className="tobenx-chat__composer" onSubmit={handleSubmit}>
            <label className="tobenx-chat__sr-only" htmlFor="tobenx-chat-input">Write your message</label>
            <input
              id="tobenx-chat-input"
              ref={inputRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Type your question..."
              autoComplete="off"
              maxLength={500}
            />
            <button type="submit" aria-label="Send message" disabled={!draft.trim()}>
              <Send size={17} aria-hidden="true" />
            </button>
          </form>
          <p className="tobenx-chat__disclaimer">Your recent chat is prefilled in WhatsApp. Review it before sending.</p>
        </section>
      )}
      <span className="tobenx-chat__announcement" aria-live="polite">{open ? 'Chat opened' : ''}</span>
    </>
  );
}
