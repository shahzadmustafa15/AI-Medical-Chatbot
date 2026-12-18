
const { useState, useRef, useEffect } = React;

const Icon = ({ name, size = 20, strokeWidth = 1.8 }) => {
    const paths = {
        heart: <><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/></>,
        "heart-pulse": <><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/><path d="M3.5 12h5l2-3 3 6 2-3h5"/></>,
        plus: <><path d="M12 5v14"/><path d="M5 12h14"/></>,
        message: <><path d="M21 11.5a8.5 8.5 0 0 1-9 8.5 9 9 0 0 1-4-.9L3 21l1.8-4a8.5 8.5 0 1 1 16.2-5.5Z"/></>,
        file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h8"/></>,
        settings: <><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a7.8 7.8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a7.8 7.8 0 0 1-1.7-1l-1.7.7-1.4-2.4L5.3 15a7.5 7.5 0 0 1-.2-2l-1.5-1 1.4-2.4 1.7.7a7.8 7.8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a7.8 7.8 0 0 1 1.7 1l1.7-.7 1.4 2.4-1.5 1a7.5 7.5 0 0 1-.2 2Z"/></>,
        upload: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/></>,
        arrow: <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
        send: <><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></>,
        activity: <><path d="M22 12h-4l-3 9-6-18-3 9H2"/></>,
        pill: <><path d="m10.5 20.5 10-10a6 6 0 0 0-8.5-8.5l-10 10a6 6 0 0 0 8.5 8.5Z"/><path d="m8 8 8 8"/></>,
        menu: <><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></>,
        close: <><path d="m18 6-12 12"/><path d="m6 6 12 12"/></>,
        trash: <><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="m19 6-1 14H6L5 6"/><path d="M10 11v5"/><path d="M14 11v5"/></>,
        shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
        sparkles: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2Z"/><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2Z"/></>,
        copy: <><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></>,
        check: <><path d="m5 12 4 4L19 6"/></>,
        clock: <><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></>,
        book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></>,
        info: <><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></>,
    };

    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {paths[name] || paths.info}
        </svg>
    );
};


const MedicalAssistant = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [uploadedFiles, setUploadedFiles] = useState([]);
    const [alert, setAlert] = useState(null);
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const [copiedMessageId, setCopiedMessageId] = useState(null);

    const messagesEndRef = useRef(null);
    const fileInputRef = useRef(null);
    const inputRef = useRef(null);
    const alertTimerRef = useRef(null);

    // API Configuration — backend remains unchanged
    const API_BASE_URL = "https://ai-medical-chatbot-api-kl3i.onrender.com";
    const ASK_ENDPOINT = "/ask/";
    const UPLOAD_ENDPOINT = "/upload_pdfs/";

    // Scroll to the latest message
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, loading]);

    // Clean up alert timer
    useEffect(() => {
        return () => clearTimeout(alertTimerRef.current);
    }, []);

    // Alerts
    const showAlert = (message, type = "success") => {
        clearTimeout(alertTimerRef.current);
        setAlert({ message, type });

        alertTimerRef.current = setTimeout(() => {
            setAlert(null);
        }, 4000);
    };

    // Simple inline bold renderer
    const renderInline = (text) => {
        const parts = text.split(/(\*\*.*?\*\*|\*.*?\*|`.*?`)/g);

        return parts.map((part, index) => {
            if (part.startsWith("**") && part.endsWith("**")) {
                return <strong key={index}>{part.slice(2, -2)}</strong>;
            }

            if (part.startsWith("*") && part.endsWith("*")) {
                return <em key={index}>{part.slice(1, -1)}</em>;
            }

            if (part.startsWith("`") && part.endsWith("`")) {
                return <code key={index}>{part.slice(1, -1)}</code>;
            }

            return part;
        });
    };

    // Render basic Markdown-like response structure
    const renderResponse = (content) => {
        if (!content) return null;

        const lines = content.replace(/\r\n/g, "\n").split("\n");
        const blocks = [];
        let listItems = [];
        let listType = null;

        const flushList = () => {
            if (!listItems.length) return;

            const ListTag = listType === "ordered" ? "ol" : "ul";

            blocks.push(
                <ListTag key={`list-${blocks.length}`}>
                    {listItems.map((item, index) => (
                        <li key={index}>{renderInline(item)}</li>
                    ))}
                </ListTag>
            );

            listItems = [];
            listType = null;
        };

        lines.forEach((line, index) => {
            const trimmed = line.trim();

            if (!trimmed) {
                flushList();
                return;
            }

            const bulletMatch = trimmed.match(/^[-*]\s+(.+)/);
            const orderedMatch = trimmed.match(/^\d+[.)]\s+(.+)/);

            if (bulletMatch || orderedMatch) {
                const type = orderedMatch ? "ordered" : "unordered";

                if (listType && listType !== type) {
                    flushList();
                }

                listType = type;
                listItems.push((bulletMatch || orderedMatch)[1]);
                return;
            }

            flushList();

            if (/^#{1,6}\s/.test(trimmed)) {
                const headingMatch = trimmed.match(/^(#{1,6})\s+(.+)/);
                blocks.push(
                    <h4 key={index}>{renderInline(headingMatch[2])}</h4>
                );
                return;
            }

            if (/^>\s?/.test(trimmed)) {
                blocks.push(
                    <blockquote key={index}>
                        {renderInline(trimmed.replace(/^>\s?/, ""))}
                    </blockquote>
                );
                return;
            }

            blocks.push(
                <p key={index}>{renderInline(trimmed)}</p>
            );
        });

        flushList();

        return <div className="response-content">{blocks}</div>;
    };

    // Submit question
    const handleSubmitQuestion = async (e) => {
        e?.preventDefault();

        const question = input.trim();

        if (!question || loading) return;

        const userMessage = {
            id: Date.now(),
            type: "user",
            content: question,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setLoading(true);
        setMobileSidebarOpen(false);

        try {
            const formData = new FormData();
            formData.append("question", question);

            const response = await fetch(
                `${API_BASE_URL}${ASK_ENDPOINT}`,
                {
                    method: "POST",
                    body: formData,
                }
            );

            if (!response.ok) {
                throw new Error(`API Error: ${response.status}`);
            }

            const data = await response.json();

            const assistantMessage = {
                id: Date.now() + 1,
                type: "assistant",
                content: data.response || "No response received.",
                sources: data.sources || [],
                timestamp: new Date(),
            };

            setMessages((prev) => [...prev, assistantMessage]);
        } catch (error) {
            console.error("Error:", error);

            showAlert(
                error.message || "Failed to get a response.",
                "error"
            );

            setMessages((prev) => [
                ...prev,
                {
                    id: Date.now() + 1,
                    type: "assistant",
                    content:
                        "I'm sorry, I couldn't process your question right now. Please check your connection and try again.",
                    sources: [],
                    timestamp: new Date(),
                    isError: true,
                },
            ]);
        } finally {
            setLoading(false);
        }
    };

    // Quick prompts
    const quickPrompts = [
        {
            icon: "activity",
            title: "Understand symptoms",
            description: "Learn about common symptoms and possible causes.",
            prompt: "What are some common causes of persistent headaches?",
        },
        {
            icon: "heart",
            title: "Heart health",
            description: "Explore cardiovascular health and prevention.",
            prompt: "How can I maintain good cardiovascular health?",
        },
        {
            icon: "pill",
            title: "Medication information",
            description: "Understand medications and their general uses.",
            prompt: "Explain how antibiotics work and when they are used.",
        },
        {
            icon: "file",
            title: "Medical documents",
            description: "Ask questions based on uploaded PDF documents.",
            prompt: "How can I understand my medical report?",
        },
    ];

    const handleQuickPrompt = (prompt) => {
        setInput(prompt);
        inputRef.current?.focus();
    };

    // New consultation
    const handleNewChat = () => {
        setMessages([]);
        setInput("");
        setAlert(null);
        setMobileSidebarOpen(false);
        inputRef.current?.focus();
    };

    // File selection
    const handleFileSelect = (e) => {
        const files = Array.from(e.target.files || []);

        files.forEach((file) => {
            if (file.type !== "application/pdf") {
                showAlert("Only PDF files are supported.", "warning");
                return;
            }

            setUploadedFiles((prev) => {
                const exists = prev.some(
                    (existing) =>
                        existing.name === file.name &&
                        existing.size === file.size
                );

                if (exists) return prev;

                return [...prev, file];
            });
        });

        e.target.value = "";
    };

    // Drag and drop
    const handleDragOver = (e) => {
        e.preventDefault();
        e.currentTarget.classList.add("dragover");
    };

    const handleDragLeave = (e) => {
        e.currentTarget.classList.remove("dragover");
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.currentTarget.classList.remove("dragover");

        const files = Array.from(e.dataTransfer.files || []);

        files.forEach((file) => {
            if (file.type !== "application/pdf") {
                showAlert("Only PDF files are supported.", "warning");
                return;
            }

            setUploadedFiles((prev) => {
                const exists = prev.some(
                    (existing) =>
                        existing.name === file.name &&
                        existing.size === file.size
                );

                return exists ? prev : [...prev, file];
            });
        });
    };

    // Remove selected file
    const removeFile = (file) => {
        setUploadedFiles((prev) =>
            prev.filter(
                (item) =>
                    item.name !== file.name ||
                    item.size !== file.size
            )
        );
    };

    // Upload PDFs
    const handleUploadFiles = async () => {
        if (!uploadedFiles.length || loading) return;

        setLoading(true);

        try {
            const formData = new FormData();

            uploadedFiles.forEach((file) => {
                formData.append("files", file);
            });

            const response = await fetch(
                `${API_BASE_URL}${UPLOAD_ENDPOINT}`,
                {
                    method: "POST",
                    body: formData,
                }
            );

            if (!response.ok) {
                throw new Error(`Upload failed: ${response.status}`);
            }

            await response.json();

            const count = uploadedFiles.length;

            showAlert(
                `${count} PDF${count > 1 ? "s" : ""} uploaded successfully.`,
                "success"
            );

            setUploadedFiles([]);
            setShowUploadModal(false);

            setMessages((prev) => [
                ...prev,
                {
                    id: Date.now(),
                    type: "system",
                    content: `${count} PDF document${count > 1 ? "s" : ""} uploaded successfully. You can now ask questions about your documents.`,
                    timestamp: new Date(),
                },
            ]);
        } catch (error) {
            console.error("Upload error:", error);

            showAlert(
                error.message || "Upload failed. Please try again.",
                "error"
            );
        } finally {
            setLoading(false);
        }
    };

    // Copy assistant response
    const handleCopy = async (message) => {
        try {
            await navigator.clipboard.writeText(message.content);
            setCopiedMessageId(message.id);

            setTimeout(() => setCopiedMessageId(null), 2000);
        } catch (error) {
            showAlert("Unable to copy response.", "error");
        }
    };

    // Format file size
    const formatFileSize = (size) => {
        if (size < 1024) return `${size} B`;
        if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
        return `${(size / (1024 * 1024)).toFixed(1)} MB`;
    };

    // Format time
    const formatTime = (timestamp) => {
        return timestamp.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    return (
        <div className="medical-chat">

            {/* Mobile Overlay */}
            {mobileSidebarOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setMobileSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`sidebar ${mobileSidebarOpen ? "sidebar-open" : ""}`}>

                <div className="sidebar-top">

                    <div className="brand">
                        <div className="brand-icon">
                            <Icon name="heart-pulse" size={23} />
                        </div>

                        <div className="brand-info">
                            <span className="brand-name">MediAI</span>
                            <span className="brand-caption">Medical intelligence</span>
                        </div>

                        <button
                            className="mobile-close-btn"
                            onClick={() => setMobileSidebarOpen(false)}
                            aria-label="Close sidebar"
                        >
                            <Icon name="close" />
                        </button>
                    </div>

                    <button className="new-chat-btn" onClick={handleNewChat}>
                        <Icon name="plus" size={19} />
                        <span>New consultation</span>
                    </button>

                    <div className="sidebar-section-label">
                        WORKSPACE
                    </div>

                    <button className="sidebar-link active">
                        <Icon name="message" size={18} />
                        <span>Medical assistant</span>
                    </button>

                    <button
                        className="sidebar-link"
                        onClick={() => {
                            setShowUploadModal(true);
                            setMobileSidebarOpen(false);
                        }}
                    >
                        <Icon name="file" size={18} />
                        <span>Medical documents</span>
                    </button>

                </div>

                <div className="sidebar-bottom">

                    <div className="sidebar-info-card">
                        <Icon name="shield" size={19} />
                        <div>
                            <strong>Health information</strong>
                            <span>Use AI responsibly. Consult a healthcare professional for medical decisions.</span>
                        </div>
                    </div>

                    <div className="sidebar-footer">
                        <div className="sidebar-footer-icon">
                            <Icon name="heart" size={17} />
                        </div>

                        <div className="sidebar-footer-text">
                            <span>MediAI Assistant</span>
                            <small>AI-powered healthcare information</small>
                        </div>
                    </div>

                </div>

            </aside>


            {/* Main */}
            <main className="chat-container">

                {/* Header */}
                <header className="chat-header">

                    <div className="header-left">

                        <button
                            className="menu-btn"
                            onClick={() => setMobileSidebarOpen(true)}
                            aria-label="Open sidebar"
                        >
                            <Icon name="menu" />
                        </button>

                        <div className="header-title-group">
                            <div className="header-title">
                                Medical AI Assistant
                            </div>
                            <div className="header-subtitle">
                                Your healthcare information companion
                            </div>
                        </div>

                    </div>

                    <div className="header-status">
                        <span className="status-indicator"></span>
                        <span>Ready</span>
                    </div>

                </header>


                {/* Alert */}
                {alert && (
                    <div className={`toast-alert alert-${alert.type}`}>
                        <span>{alert.message}</span>

                        <button
                            onClick={() => setAlert(null)}
                            aria-label="Dismiss alert"
                        >
                            <Icon name="close" size={16} />
                        </button>
                    </div>
                )}


                {/* Conversation */}
                <section className={`messages-area ${messages.length === 0 ? "messages-empty" : ""}`}>

                    {messages.length === 0 ? (

                        <div className="welcome-screen">

                            <div className="welcome-icon-wrap">
                                <div className="welcome-icon">
                                    <Icon name="heart-pulse" size={34} />
                                </div>
                                <span className="welcome-icon-glow"></span>
                            </div>

                            <div className="welcome-heading">
                                <div className="welcome-eyebrow">
                                    <Icon name="sparkles" size={15} />
                                    <span>YOUR AI HEALTHCARE COMPANION</span>
                                </div>

                                <h1>
                                    How can I help<br />
                                    <span>you today?</span>
                                </h1>

                                <p>
                                    Ask questions about health, medical conditions,
                                    or your documents. Let's explore the information
                                    you need.
                                </p>
                            </div>

                            <div className="prompt-grid">

                                {quickPrompts.map((item, index) => (
                                    <button
                                        key={index}
                                        className="prompt-card"
                                        onClick={() => handleQuickPrompt(item.prompt)}
                                    >
                                        <div className="prompt-card-icon">
                                            <Icon name={item.icon} size={20} />
                                        </div>

                                        <div className="prompt-card-content">
                                            <span className="prompt-card-title">
                                                {item.title}
                                            </span>
                                            <span className="prompt-card-description">
                                                {item.description}
                                            </span>
                                        </div>

                                        <div className="prompt-card-arrow">
                                            <Icon name="arrow" size={17} />
                                        </div>
                                    </button>
                                ))}

                            </div>

                        </div>

                    ) : (

                        <div className="conversation-wrapper">

                            <div className="conversation-content">

                                {messages.map((message) => (

                                    <div
                                        key={message.id}
                                        className={`message-row message-${message.type} ${message.isError ? "message-error" : ""}`}
                                    >

                                        {message.type === "system" ? (

                                            <div className="system-message">
                                                <Icon name="check" size={18} />
                                                <span>{message.content}</span>
                                            </div>

                                        ) : message.type === "user" ? (

                                            <div className="user-message-container">

                                                <div className="user-message-meta">
                                                    <span>You</span>
                                                    <span>{formatTime(message.timestamp)}</span>
                                                </div>

                                                <div className="user-message-bubble">
                                                    {message.content}
                                                </div>

                                            </div>

                                        ) : (

                                            <div className="assistant-message-container">

                                                <div className="assistant-message-header">

                                                    <div className="assistant-avatar">
                                                        <Icon name="heart-pulse" size={18} />
                                                    </div>

                                                    <div className="assistant-meta">
                                                        <strong>MediAI</strong>
                                                        <span>{formatTime(message.timestamp)}</span>
                                                    </div>

                                                </div>

                                                <div className="assistant-message-body">
                                                    {renderResponse(message.content)}
                                                </div>

                                                {message.sources && message.sources.length > 0 && (

                                                    <div className="sources-section">

                                                        <div className="sources-heading">
                                                            <Icon name="book" size={15} />
                                                            <span>Referenced documents</span>
                                                        </div>

                                                        <div className="sources-list">
                                                            {message.sources.map((source, index) => (
                                                                <span
                                                                    key={index}
                                                                    className="source-chip"
                                                                >
                                                                    <Icon name="file" size={14} />
                                                                    {String(source).split(/[\\/]/).pop()}
                                                                </span>
                                                            ))}
                                                        </div>

                                                    </div>

                                                )}

                                                {!message.isError && (
                                                    <div className="message-toolbar">
                                                        <button
                                                            className="message-tool-btn"
                                                            onClick={() => handleCopy(message)}
                                                            title="Copy response"
                                                        >
                                                            <Icon
                                                                name={copiedMessageId === message.id ? "check" : "copy"}
                                                                size={15}
                                                            />

                                                            <span>
                                                                {copiedMessageId === message.id
                                                                    ? "Copied"
                                                                    : "Copy"}
                                                            </span>
                                                        </button>
                                                    </div>
                                                )}

                                            </div>

                                        )}

                                    </div>

                                ))}


                                {/* Loading */}
                                {loading && (
                                    <div className="message-row message-assistant">

                                        <div className="assistant-message-container">

                                            <div className="assistant-message-header">
                                                <div className="assistant-avatar">
                                                    <Icon name="heart-pulse" size={18} />
                                                </div>

                                                <div className="assistant-meta">
                                                    <strong>MediAI</strong>
                                                    <span>Thinking</span>
                                                </div>
                                            </div>

                                            <div className="typing-indicator">
                                                <span></span>
                                                <span></span>
                                                <span></span>
                                            </div>

                                        </div>

                                    </div>
                                )}

                            </div>

                        </div>

                    )}

                    <div ref={messagesEndRef} />

                </section>


                {/* Composer */}
                <footer className="composer-area">

                    <div className="composer-container">

                        <form
                            className="composer"
                            onSubmit={handleSubmitQuestion}
                        >

                            <textarea
                                ref={inputRef}
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" && !e.shiftKey) {
                                        e.preventDefault();
                                        handleSubmitQuestion(e);
                                    }
                                }}
                                placeholder="Ask anything about health..."
                                disabled={loading}
                                rows={1}
                            />

                            <div className="composer-toolbar">

                                <div className="composer-left">

                                    <button
                                        type="button"
                                        className="composer-tool"
                                        onClick={() => setShowUploadModal(true)}
                                        title="Upload medical documents"
                                        disabled={loading}
                                    >
                                        <Icon name="plus" size={18} />
                                        <span>Attach documents</span>
                                    </button>

                                </div>

                                <button
                                    type="submit"
                                    className={`composer-send ${input.trim() && !loading ? "send-active" : ""}`}
                                    disabled={!input.trim() || loading}
                                    aria-label="Send message"
                                >
                                    <Icon name="send" size={18} />
                                </button>

                            </div>

                        </form>

                        <div className="composer-disclaimer">
                            <Icon name="shield" size={13} />
                            <span>
                                AI can make mistakes. Always consult a qualified
                                healthcare professional.
                            </span>
                        </div>

                    </div>

                </footer>

            </main>


            {/* Upload Modal */}
            {showUploadModal && (

                <div
                    className="modal-overlay"
                    onClick={(e) => {
                        if (e.target === e.currentTarget && !loading) {
                            setShowUploadModal(false);
                            setUploadedFiles([]);
                        }
                    }}
                >

                    <div className="upload-modal">

                        <div className="modal-top">

                            <div className="modal-icon">
                                <Icon name="file" size={23} />
                            </div>

                            <button
                                className="modal-close"
                                onClick={() => {
                                    if (!loading) {
                                        setShowUploadModal(false);
                                        setUploadedFiles([]);
                                    }
                                }}
                                disabled={loading}
                                aria-label="Close modal"
                            >
                                <Icon name="close" size={19} />
                            </button>

                        </div>

                        <h2>Upload medical documents</h2>

                        <p className="modal-description">
                            Add PDF documents to your workspace. You can ask
                            questions about their contents once uploaded.
                        </p>


                        {/* Upload zone */}
                        <div
                            className="upload-zone"
                            onClick={() => fileInputRef.current?.click()}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                        >

                            <div className="upload-zone-icon">
                                <Icon name="upload" size={27} />
                            </div>

                            <div className="upload-zone-title">
                                Drop your files here
                            </div>

                            <div className="upload-zone-description">
                                or <span>browse files</span> on your computer
                            </div>

                            <div className="upload-zone-limit">
                                PDF documents only
                            </div>

                            <input
                                ref={fileInputRef}
                                type="file"
                                accept=".pdf,application/pdf"
                                multiple
                                onChange={handleFileSelect}
                                hidden
                            />

                        </div>


                        {/* File list */}
                        {uploadedFiles.length > 0 && (

                            <div className="selected-files">

                                <div className="selected-files-heading">
                                    Selected files
                                    <span>{uploadedFiles.length}</span>
                                </div>

                                {uploadedFiles.map((file, index) => (

                                    <div
                                        className="selected-file"
                                        key={`${file.name}-${file.size}-${index}`}
                                    >

                                        <div className="selected-file-icon">
                                            <Icon name="file" size={19} />
                                        </div>

                                        <div className="selected-file-info">
                                            <span className="selected-file-name">
                                                {file.name}
                                            </span>
                                            <span className="selected-file-size">
                                                {formatFileSize(file.size)}
                                            </span>
                                        </div>

                                        <button
                                            className="remove-file-btn"
                                            onClick={() => removeFile(file)}
                                            disabled={loading}
                                            title="Remove file"
                                        >
                                            <Icon name="trash" size={16} />
                                        </button>

                                    </div>

                                ))}

                            </div>

                        )}


                        {/* Modal actions */}
                        <div className="modal-actions">

                            <button
                                className="modal-cancel"
                                onClick={() => {
                                    if (!loading) {
                                        setShowUploadModal(false);
                                        setUploadedFiles([]);
                                    }
                                }}
                                disabled={loading}
                            >
                                Cancel
                            </button>

                            <button
                                className="modal-upload-btn"
                                onClick={handleUploadFiles}
                                disabled={!uploadedFiles.length || loading}
                            >
                                {loading ? (
                                    <>
                                        <span className="button-spinner"></span>
                                        Uploading...
                                    </>
                                ) : (
                                    <>
                                        <Icon name="upload" size={17} />
                                        Upload {uploadedFiles.length > 0
                                            ? `${uploadedFiles.length} file${uploadedFiles.length > 1 ? "s" : ""}`
                                            : "documents"}
                                    </>
                                )}
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
};


// Render
ReactDOM.createRoot(document.getElementById("root")).render(<MedicalAssistant />);
