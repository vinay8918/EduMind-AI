
import {
    FileText,
    BookOpen,
    Trash2,
    Files,
    MessageSquare
} from "lucide-react";

import { useDocuments } from "../context/DocumentContext";
import { useNavigate } from "react-router-dom";

function Documents() {
    const { documents } = useDocuments();
    const navigate = useNavigate();

    return (
        <div className="dashboard">

            {/* Page Heading */}
            <div className="welcome">
                <div>
                    <span className="welcome-tag">
                        <BookOpen size={15} />
                        YOUR LIBRARY
                    </span>

                    <h1>My Documents</h1>

                    <p>
                        View and manage your uploaded textbooks
                        and study materials.
                    </p>
                </div>
            </div>

            {/* Document Statistics */}
            <div className="stats">
                <div className="stat-card">
                    <div className="stat-icon">
                        <Files size={22} />
                    </div>

                    <h2>{documents.length}</h2>
                    <p>Total Documents</p>
                </div>

                <div className="stat-card">
                    <div className="stat-icon">
                        <FileText size={22} />
                    </div>

                    <h2>
                        {documents.reduce(
                            (total, doc) => total + (doc.total_pages || 0),
                            0
                        )}
                    </h2>

                    <p>Total Pages</p>
                </div>
            </div>

            {/* Documents List */}
            <div className="section-heading">
                <div>
                    <h2>Uploaded Files</h2>
                    <p>Your processed PDF documents.</p>
                </div>
            </div>

            {documents.length > 0 ? (

                <div className="documents-grid">

                    {documents.map((doc, index) => (

                        <div className="document-card" key={doc.document_id || index}>

                            <div className="document-card-top">
                                <div className="document-file-icon">
                                    <FileText size={25} />
                                </div>

                                <span className="document-status">
                                    <span className="status-dot"></span>
                                    Processed
                                </span>
                            </div>

                            <h3>{doc.filename}</h3>

                            <div className="document-card-info">
                                <span>
                                    <BookOpen size={15} />
                                    {doc.total_pages} Pages
                                </span>

                                <span>
                                    {doc.total_chunks} Chunks
                                </span>
                            </div>

                            <button
                                className="document-chat-btn"
                                onClick={() => {
                                    navigate("/chat", {
                                        state: {
                                            documentId: doc.document_id,
                                            filename: doc.filename
                                        }
                                    });
                                }}
                            >
                                <MessageSquare size={16} />
                                Ask Questions
                            </button>

                        </div>

                    ))}

                </div>

            ) : (

                <div className="documents-empty">
                    <div className="empty-icon">
                        <FileText size={30} />
                    </div>

                    <h3>No documents available</h3>

                    <p>
                        Upload a textbook or study PDF from your
                        Dashboard. Your documents will appear here.
                    </p>

                    <button
                        className="document-chat-btn"
                        onClick={() => navigate("/")}
                    >
                        Go to Dashboard
                    </button>
                </div>

            )}

        </div>
    );
}

export default Documents;
