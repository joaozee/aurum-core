import { useState } from "react";
import { Bot, Send, Sparkles } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import ReactMarkdown from "react-markdown";

const quickActions = [
  "Resumo das tarefas pendentes",
  "O que decidimos recentemente?",
  "Resumo das conversas",
  "Próximas ações sugeridas",
];

export default function AurumAI() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async (text) => {
    if (!text.trim() || loading) return;
    const userMsg = { role: "user", content: text.trim() };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await base44.functions.invoke("askAssistant", { question: text.trim() });
      const answer = res?.data?.answer || "Desculpe, não consegui responder agora.";
      setMessages(prev => [...prev, { role: "assistant", content: answer }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: "assistant", content: "Desculpe, houve um erro ao processar sua pergunta." }]);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gold/15 flex items-center justify-center">
          <Bot className="w-5 h-5 text-gold" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">APP VELHO AI</h1>
          <p className="text-sm text-muted-foreground">Assistente inteligente do APP VELHO</p>
        </div>
      </div>

      {/* Quick Actions */}
      {messages.length === 0 && (
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map(action => (
            <button
              key={action}
              onClick={() => sendMessage(action)}
              className="bg-card border border-border rounded-xl p-4 text-left hover:border-gold/30 transition-colors group"
            >
              <Sparkles className="w-4 h-4 text-gold mb-2" />
              <p className="text-sm text-foreground group-hover:text-gold transition-colors">{action}</p>
            </button>
          ))}
        </div>
      )}

      {/* Messages */}
      <div className="space-y-4 min-h-[200px]">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}>
            {msg.role === "assistant" && (
              <div className="w-7 h-7 rounded-full bg-gold/20 flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-3.5 h-3.5 text-gold" />
              </div>
            )}
            <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
              msg.role === "user"
                ? "bg-gold/15 rounded-tr-md"
                : "bg-card border border-border rounded-tl-md"
            }`}>
              {msg.role === "assistant" ? (
                <div className="text-sm text-foreground/90 prose prose-invert prose-sm max-w-none">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              ) : (
                <p className="text-sm text-foreground">{msg.content}</p>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-3">
            <div className="w-7 h-7 rounded-full bg-gold/20 flex items-center justify-center shrink-0">
              <Bot className="w-3.5 h-3.5 text-gold animate-pulse" />
            </div>
            <div className="bg-card border border-border rounded-2xl rounded-tl-md px-4 py-3">
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-gold animate-bounce" />
                <div className="w-1.5 h-1.5 rounded-full bg-gold animate-bounce" style={{ animationDelay: "0.1s" }} />
                <div className="w-1.5 h-1.5 rounded-full bg-gold animate-bounce" style={{ animationDelay: "0.2s" }} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="bg-card border border-border rounded-xl p-3 flex flex-col md:flex-row gap-2 md:gap-3 items-stretch md:items-end sticky bottom-6">
        <Textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(input); }}}
          placeholder="Pergunte qualquer coisa ao APP VELHO AI..."
          className="bg-secondary border-border resize-none min-h-[48px] max-h-[120px] text-sm flex-1"
          style={{ fontSize: "16px" }}
        />
        <Button
          onClick={() => sendMessage(input)}
          disabled={loading || !input.trim()}
          className="bg-gold hover:bg-gold-hover text-black shrink-0 w-full md:w-auto min-h-[44px]"
        >
          <Send className="w-4 h-4 md:mr-0 mr-2" /> <span className="md:hidden">Perguntar</span>
        </Button>
      </div>
    </div>
  );
}