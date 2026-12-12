
import { useLocation, useNavigate } from "react-router-dom";
import {
    MessageSquare,
    FileText,
    ArrowLeft
} from "lucide-react";

import Chat from "../components/Chat";
import { useDocuments } from "../context/DocumentContext";

function ChatPage() {
    const location = useLocation();
    const navigate = useNavigate();

    const { documents } = useDocuments();

    // Get selected document information
    const selectedDocumentId = location.state?.documentId;

    const selectedDocument = documents.find(
        (doc) => doc.document_id === selectedDocumentId
    );

    // If no document is selected, use the latest uploaded document
    const activeDocument =
        selectedDocument || documents[documents.length - 1];

    return (
        <div className="dashboard">

            {/* Page Heading */}
            <div className="welcome">
                <div>
                    <span className="welcome-tag">
                        <MessageSquare size={15} />
                        AI CONVERSATION
                    </span>

                    <h1>AI Chat</h1>

                    <p>
                        Ask questions and learn from your uploaded
                        study materials.
                    </p>
                </div>
            </div>

            {activeDocument ? (
                <>
                    {/* Selected Document */}
                    <div className="chat-document-info">
                        <div className="section-icon">
                            <FileText size={22} />
                        </div>

                        <div>
                            <h3>{activeDocument.filename}</h3>
                            <p>
                                {activeDocument.total_pages} Pages
                                {" · "}
                                Ready for questions
                            </p>
                        </div>
                    </div>

                    <div className="section-heading">
                        <div>
                            <h2>Ask EduMind AI</h2>
                            <p>
                                Your answers are based on the selected PDF.
                            </p>
                        </div>
                    </div>

                    <Chat
                        documentId={activeDocument.document_id}
                    />

                </>
            ) : (
                <div className="documents-empty">
                    <div className="empty-icon">
                        <MessageSquare size={30} />
                    </div>

                    <h3>No document selected</h3>

                    <p>
                        Upload a PDF before starting an AI conversation.
                    </p>

                    <button
                        className="document-chat-btn"
                        onClick={() => navigate("/")}
                    >
                        <ArrowLeft size={16} />
                        Go to Dashboard
                    </button>
                </div>
            )}

        </div>
    );
}

export default ChatPage;
