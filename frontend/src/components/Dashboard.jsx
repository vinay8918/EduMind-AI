
import {
    BookOpen,
    FileText,
    Layers,
    Sparkles,
    ShieldCheck
} from "lucide-react";

import FileUpload from "../components/FileUpload";
import Chat from "../components/Chat";
import { useDocuments } from "../context/DocumentContext";

function Dashboard() {
    const { documents, addDocument } = useDocuments();

    // Get the latest uploaded document
    const document = documents.length > 0
        ? documents[documents.length - 1]
        : null;

    // Save uploaded document in shared context
    const handleUploadSuccess = (data) => {
        addDocument(data);
    };

    return (
        <div className="dashboard" id="dashboard">

            {/* Welcome Section */}
            <div className="welcome">
                <div>
                    <span className="welcome-tag">
                        <Sparkles size={15} />
                        YOUR AI LEARNING SPACE
                    </span>

                    <h1>Welcome to EduMind AI 👋</h1>

                    <p>
                        Upload your study materials and get instant,
                        document-based answers with AI.
                    </p>
                </div>
            </div>

            {/* Statistics */}
            <div className="stats">

                <div className="stat-card">
                    <div className="stat-icon">
                        <BookOpen size={22} />
                    </div>
                    <h2>Smart Learning</h2>
                    <p>Understand complex topics easily.</p>
                </div>

                <div className="stat-card">
                    <div className="stat-icon">
                        <FileText size={22} />
                    </div>
                    <h2>PDF Support</h2>
                    <p>Upload your textbooks and notes.</p>
                </div>

                <div className="stat-card">
                    <div className="stat-icon">
                        <ShieldCheck size={22} />
                    </div>
                    <h2>Source-Based AI</h2>
                    <p>Get answers with relevant page references.</p>
                </div>

            </div>

            {/* Upload Section */}
            <div className="section-heading">
                <div>
                    <h2>Start Learning</h2>
                    <p>Upload a PDF to begin your learning session.</p>
                </div>
            </div>

            <div className="upload-section" id="documents">
                <div className="upload-heading">
                    <div className="section-icon">
                        <FileText size={22} />
                    </div>

                    <div>
                        <h3>Upload Your Study Material</h3>
                        <p>Supported format: PDF</p>
                    </div>
                </div>

                <FileUpload onUploadSuccess={handleUploadSuccess} />
            </div>

            {/* Latest Uploaded Document */}
            {document && (
                <div className="document-details">

                    <div className="document-heading">
                        <div className="section-icon">
                            <BookOpen size={22} />
                        </div>

                        <div>
                            <h3>Document Processed Successfully</h3>
                            <p>Your document is ready for questions.</p>
                        </div>
                    </div>

                    <div className="document-info">
                        <div>
                            <span>Filename</span>
                            <strong>{document.filename}</strong>
                        </div>

                        <div>
                            <span>Total Pages</span>
                            <strong>{document.total_pages}</strong>
                        </div>

                        <div>
                            <span>Text Chunks</span>
                            <strong>{document.total_chunks}</strong>
                        </div>
                    </div>

                    <div className="document-status">
                        <ShieldCheck size={17} />
                        Document ready
                    </div>
                </div>
            )}

            {/* AI Chat */}
            {document && (
                <div className="chat-section" id="ai-chat">
                    <div className="section-heading">
                        <div>
                            <h2>Ask EduMind AI</h2>
                            <p>Ask anything about your uploaded document.</p>
                        </div>

                        <span className="ai-status">
                            <span className="status-dot"></span>
                            Ready
                        </span>
                    </div>

                    <Chat documentId={document.document_id} />
                </div>
            )}

            {/* Empty State */}
            {!document && (
                <div className="empty-state">
                    <div className="empty-icon">
                        <Layers size={25} />
                    </div>

                    <h3>Your learning workspace is waiting</h3>

                    <p>
                        Upload a textbook or study PDF to start
                        asking questions and exploring its content.
                    </p>
                </div>
            )}

        </div>
    );
}

export default Dashboard;
