import { FormEvent, useState } from 'react';
import { Check, ChevronDown, CircleHelp, Image, Menu, MessageCircle, Mic, MoreHorizontal, Paperclip, PanelLeftClose, PenLine, Plus, Search, Settings, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import './styles.css';

type Message = { role: 'user' | 'assistant'; content: string };
const suggestions = ['How Duck.ai Works', 'Chat Suggestions', 'Create & Edit Images'];
const models = ['GPT-6 Luna', 'GPT-5.4 mini', 'Claude Haiku 5.5', 'Mistral Small 4'];

function DuckLogo({ size = 38 }: { size?: number }) {
  return <span className="duck-logo" style={{ width: size, height: size }} aria-label="Duck.ai logo"><svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="38" fill="#f05f2b"/><circle cx="48" cy="48" r="32" fill="#fff"/><path d="M40 29c-5 4-8 11-8 19 0 14 9 24 22 24 8 0 15-4 19-10-5 2-10 2-14-1-3-2-5-5-6-9 6 3 13 2 18-1-4-3-7-7-8-12-6 1-12-2-15-7-2-3-4-4-8-3Z" fill="#5b9dcc"/><circle cx="57" cy="39" r="3" fill="#253340"/><path d="M57 50c7 2 13 1 19-3-2 7-8 11-15 11-4 0-7-3-4-8Z" fill="#f5a928"/><path d="M47 63c5 3 11 4 16 2-3 5-8 7-14 5-3-1-4-4-2-7Z" fill="#38a95b"/><path d="M70 17l4 8 8 3-8 3-4 8-3-8-8-3 8-3 3-8Z" fill="#fff"/></svg></span>;
}

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(() => typeof window === 'undefined' || window.innerWidth > 700);
  const [input, setInput] = useState('');
  const [modelOpen, setModelOpen] = useState(false);
  const [model, setModel] = useState(models[0]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [notice, setNotice] = useState('');
  const send = (event?: FormEvent) => {
    event?.preventDefault();
    const text = input.trim();
    if (!text) return;
    setMessages([...messages, { role: 'user', content: text }, { role: 'assistant', content: 'This local Duck.ai demo has no AI provider connected yet. Your message stayed in this browser session.' }]);
    setInput('');
  };
  const startNew = () => { setMessages([]); setInput(''); setNotice(''); };
  const chooseSuggestion = (text: string) => { if (text === 'How Duck.ai Works') setNotice('Duck.ai anonymizes chats before sending them to model providers.'); else if (text === 'Chat Suggestions') setNotice('Try asking for a summary, a plan, or a clear explanation.'); else setNotice('Image and editing tools are available in the full Duck.ai product.'); };

  return <div className="app-shell">
    {sidebarOpen && <button className="scrim" aria-label="Close sidebar" onClick={() => setSidebarOpen(false)} />}
    <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
      <div className="sidebar-brand"><DuckLogo size={30}/><strong>Duck.ai</strong><button className="sidebar-close" onClick={() => setSidebarOpen(false)} aria-label="Hide sidebar"><PanelLeftClose size={17}/></button></div>
      <button className="side-action primary" onClick={startNew}><PenLine size={17}/><span>New Chat</span><kbd>⌘ + ⇧ + O</kbd></button>
      <button className="side-action" onClick={() => setNotice('Voice chat is available in the full Duck.ai product.')}><Mic size={17}/><span>New Voice Chat</span></button>
      <button className="side-action" onClick={() => setNotice('Image creation is available in the full Duck.ai product.')}><Image size={17}/><span>New Image</span><kbd>⌘ + ⇧ + I</kbd></button>
      <div className="sidebar-spacer" />
      <button className="side-action settings" onClick={() => setNotice('Settings are local to this demo.')}><Settings size={17}/><span>Settings &amp; More</span><em>Free</em><ChevronDown size={15}/></button>
      <div className="side-footer"><span>by <b>DuckDuckGo</b></span><i>|</i><button>Get the App</button></div>
    </aside>
    <main className="main">
      <header className="topbar"><button className="top-icon" onClick={() => setSidebarOpen(true)} aria-label="Show sidebar"><Menu size={19}/></button><div className="top-right"><button className="top-icon" aria-label="Open settings"><MoreHorizontal size={20}/></button></div></header>
      <section className="workspace">
        {messages.length === 0 ? <div className="welcome"><DuckLogo size={88}/><h1>Duck.ai, by<br className="mobile-break"/> DuckDuckGo</h1>{notice && <div className="notice"><Check size={15}/>{notice}<button onClick={() => setNotice('')} aria-label="Dismiss notice"><X size={14}/></button></div>}</div> : <div className="messages">{messages.map((message, index) => <div className={`message ${message.role}`} key={index}><div className="message-avatar">{message.role === 'assistant' ? <DuckLogo size={28}/> : 'A'}</div><div><b>{message.role === 'assistant' ? 'Duck.ai' : 'You'}</b><p>{message.content}</p></div></div>)}</div>}
        <div className="composer-area">
          <form className="composer" onSubmit={send}><textarea value={input} onChange={e => setInput(e.target.value)} placeholder="Ask anything privately" aria-label="Ask anything privately" rows={1}/><button className="mic" type="button" aria-label="Dictate"><Mic size={16}/></button><div className="composer-tools"><button type="button" aria-label="Add images or PDFs"><Paperclip size={18}/></button><button type="button" className="tools-button" onClick={() => setNotice('Tools are available in the full Duck.ai product.')}><SlidersHorizontal size={16}/>Tools</button><div className="model-picker"><button type="button" className="model-button" onClick={() => setModelOpen(!modelOpen)}>{model}<ChevronDown size={14}/></button>{modelOpen && <div className="model-menu">{models.map(item => <button type="button" key={item} onClick={() => { setModel(item); setModelOpen(false); }}><span>{item}</span>{item === model && <Check size={14}/>}</button>)}</div>}</div><button className="ask" type="submit" disabled={!input.trim()}>Ask</button></div></form>
          <p className="privacy-note"><span><Check size={14}/></span>DuckDuckGo anonymizes your chats. By clicking 'Ask' you agree to our <a href="#privacy">Privacy Policy</a> and <a href="#terms">Terms of Service</a>.</p>
        </div>
        <div className="suggestions">{suggestions.map((item, i) => <button key={item} onClick={() => chooseSuggestion(item)}>{i === 0 ? <DuckLogo size={17}/> : i === 1 ? <MessageCircle size={16}/> : <Image size={16}/>}<span>{item}</span></button>)}</div>
      </section>
    </main>
  </div>;
}
export default App;