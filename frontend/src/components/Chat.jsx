
import { useState, useRef, useEffect } from "react";
import {
    Send,
    Bot,
    User,
    BookOpen,
    Sparkles,
    Loader2
} from "lucide-react";

import API from "../services/api";

function Chat({ documentId }) {
    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);

    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }, [messages, loading]);

    const handleSend = async () => {
        if (!question.trim() || loading || !documentId) return;

        const userQuestion = question.trim();

        setMessages((previous) => [
            ...previous,
            {
                role: "user",
                content: userQuestion
            }
        ]);

        setQuestion("");

        try {
            setLoading(true);

            const response = await API.post("/chat", {
                question: userQuestion,
                document_id: documentId
            });

            const answer = response.data.answer;

            const answerText =
                typeof answer === "string"
                    ? answer
                    : Array.isArray(answer)
                    ? answer
                        .map((item) =>
                            typeof item === "string"
                                ? item
                                : item?.text || ""
                        )
                        .filter(Boolean)
                        .join("\n")
                    : answer?.text || "Unable to extract the answer.";

            setMessages((previous) => [
                ...previous,
                {
                    role: "assistant",
                    content: answerText,
                    sources: response.data.sources || []
                }
            ]);

        } catch (error) {
            console.error("Chat API Error:", error);

            setMessages((previous) => [
                ...previous,
                {
                    role: "assistant",
                    content:
                        error.response?.data?.detail ||
                        "Unable to get an answer. Please try again."
                }
            ]);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="chat-container">

            {/* Chat Header */}
            <div className="chat-header">
                <div className="chat-header-info">
                    <div className="bot-avatar">
                        <Bot size={23} />
                    </div>

                    <div>
                        <h3>EduMind AI Assistant</h3>
                        <p>
                            <span className="chat-online-dot"></span>
                            Ready to answer your questions
                        </p>
                    </div>
                </div>

                <div className="chat-powered">
                    <Sparkles size={15} />
                    AI Powered
                </div>
            </div>

            {/* Messages */}
            <div className="chat-messages">

                {messages.length === 0 && (
                    <div className="chat-empty">
                        <div className="chat-empty-icon">
                            <BookOpen size={30} />
                        </div>

                        <h3>What would you like to learn?</h3>

                        <p>
                            Ask questions about your uploaded textbook.
                            EduMind AI will find relevant information
                            and answer using your document.
                        </p>

                        <div className="suggested-question">
                            <Sparkles size={15} />
                            Ask me to explain a topic in simple English.
                        </div>
                    </div>
                )}

                {messages.map((message, index) => (
                    <div
                        key={index}
                        className={`chat-message ${message.role}`}
                    >
                        <div className="message-avatar">
                            {message.role === "user" ? (
                                <User size={18} />
                            ) : (
                                <Bot size={18} />
                            )}
                        </div>

                        <div className="message-content">
                            <span className="message-name">
                                {message.role === "user"
                                    ? "You"
                                    : "EduMind AI"}
                            </span>

                            <div className="message-bubble">
                                <p>{String(message.content ?? "")}</p>
                            </div>

                            {message.sources?.length > 0 && (
                                <div className="source-pages">
                                    <BookOpen size={14} />
                                    <span>
                                        Sources: Pages{" "}
                                        {message.sources.join(", ")}
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>
                ))}

                {loading && (
                    <div className="chat-message assistant">
                        <div className="message-avatar">
                            <Bot size={18} />
                        </div>

                        <div className="message-content">
                            <span className="message-name">
                                EduMind AI
                            </span>

                            <div className="typing-indicator">
                                <Loader2 size={17} className="spin" />
                                Finding an answer...
                            </div>
                        </div>
                    </div>
                )}

                <div ref={messagesEndRef} />

            </div>

            {/* Input Area */}
            <div className="chat-input-area">
                <div className="chat-input-box">

                    <input
                        type="text"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault();
                                handleSend();
                            }
                        }}
                        placeholder="Ask anything about your textbook..."
                        disabled={loading}
                    />

                    <button
                        type="button"
                        className="send-btn"
                        onClick={handleSend}
                        disabled={loading || !question.trim()}
                        aria-label="Send message"
                    >
                        <Send size={19} />
                    </button>

                </div>

                <p className="chat-disclaimer">
                    EduMind AI answers based on your uploaded document.
                </p>
            </div>

        </div>
    );
}

export default Chat;
