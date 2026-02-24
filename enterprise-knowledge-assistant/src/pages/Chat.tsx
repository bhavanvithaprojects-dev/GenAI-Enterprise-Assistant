import { useState, useRef, useEffect } from "react";
import {
  Send,
  Upload,
  Trash2,
  FileText,
  User,
  Paperclip,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import ReactMarkdown from "react-markdown";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface UploadedFile {
  id: string;
  name: string;
  size: string;
  type: string;
}

const ChatPage = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello! I'm the Enterprise GenAI Knowledge Assistant ✨\n\nUpload your documents and ask me anything about them.",
      timestamp: new Date(),
    },
  ]);

  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // ================================
  // SEND MESSAGE (Backend Connected)
  // ================================
  const sendMessage = async (text?: string) => {
    const content = text || input.trim();
    if (!content || isTyping) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/agent/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query: content }),
      });

      const data = await response.json();

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "assistant",
          content: "⚠️ Unable to connect to backend.",
          timestamp: new Date(),
        },
      ]);
    }

    setIsTyping(false);
  };

  // ================================
  // FILE UPLOAD
  // ================================
  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/documents/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();
      alert(data.message);

      setFiles((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          name: file.name,
          size: (file.size / 1024 / 1024).toFixed(1) + " MB",
          type:
            file.name.split(".").pop()?.toUpperCase() || "FILE",
        },
      ]);
    } catch (error) {
      alert("Upload failed.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col pt-16 bg-background">
      <div className="flex flex-1 container max-w-6xl mx-auto py-6">

        {/* Sidebar */}
        <div className="hidden lg:flex flex-col w-72 pr-5 gap-4">
          <div className="rounded-2xl border bg-card/70 p-4">
            <div className="flex justify-between mb-4">
              <h3 className="font-bold text-sm">Uploaded Files</h3>
              <span className="text-xs text-muted-foreground">
                {files.length} docs
              </span>
            </div>

            <div className="space-y-2 mb-4">
              {files.map((file) => (
                <div
                  key={file.id}
                  className="flex items-center gap-2 bg-muted/30 border p-2 rounded-xl"
                >
                  <FileText className="h-4 w-4 text-primary" />
                  <div className="flex-1">
                    <p className="text-xs font-semibold truncate">
                      {file.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {file.size}
                    </p>
                  </div>

                  <button
                    onClick={async () => {
                      await fetch(
                        `http://127.0.0.1:8000/documents/${file.name}`,
                        { method: "DELETE" }
                      );
                      setFiles((prev) =>
                        prev.filter((f) => f.id !== file.id)
                      );
                    }}
                  >
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </button>
                </div>
              ))}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx,.txt"
              className="hidden"
              onChange={handleFileUpload}
            />

            <Button
              onClick={() => fileInputRef.current?.click()}
              variant="outline"
              size="sm"
              className="w-full"
            >
              <Upload className="h-4 w-4 mr-2" />
              Upload
            </Button>
          </div>
        </div>

        {/* Chat */}
        <div className="flex-1 flex flex-col border rounded-2xl bg-card/40 overflow-hidden">

          {/* Header */}
          <div className="flex items-center gap-3 border-b px-6 py-4">
            <Sparkles className="h-5 w-5 text-primary" />
            <h2 className="font-bold text-sm">
              Enterprise GenAI Knowledge Assistant
            </h2>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${
                  msg.role === "user"
                    ? "flex-row-reverse"
                    : ""
                }`}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                  {msg.role === "assistant" ? (
                    <Sparkles className="h-4 w-4 text-primary" />
                  ) : (
                    <User className="h-4 w-4" />
                  )}
                </div>

                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm ${
                    msg.role === "assistant"
                      ? "bg-muted/35 border"
                      : "bg-primary text-white"
                  }`}
                >
                  <ReactMarkdown
                    components={{
                      p: ({ children }) => (
                        <p className="mb-2">{children}</p>
                      ),
                      strong: ({ children }) => (
                        <strong className="font-semibold text-foreground">
                          {children}
                        </strong>
                      ),
                      li: ({ children }) => (
                        <li className="ml-4 list-disc">
                          {children}
                        </li>
                      ),
                    }}
                  >
                    {msg.content}
                  </ReactMarkdown>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3">
                <Sparkles className="h-4 w-4 text-primary" />
                <div className="text-sm">Thinking...</div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="border-t p-4 flex gap-3">
            <div className="flex-1 flex items-center border rounded-xl px-4 py-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && sendMessage()
                }
                placeholder="Ask anything..."
                className="flex-1 bg-transparent outline-none"
              />
              <button
                onClick={() =>
                  fileInputRef.current?.click()
                }
              >
                <Paperclip className="h-4 w-4" />
              </button>
            </div>

            <Button
              onClick={() => sendMessage()}
              disabled={!input.trim() || isTyping}
              className="h-12 w-12 p-0"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
