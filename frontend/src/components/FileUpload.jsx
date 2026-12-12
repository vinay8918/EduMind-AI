
import { useState, useRef } from "react";
import {
    UploadCloud,
    FileText,
    X,
    CheckCircle,
    AlertCircle,
    Loader2
} from "lucide-react";

import API from "../services/api";

function FileUpload({ onUploadSuccess }) {
    const [file, setFile] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [dragActive, setDragActive] = useState(false);

    const inputRef = useRef(null);

    const selectFile = (selectedFile) => {
        if (!selectedFile) return;

        if (
            selectedFile.type !== "application/pdf" &&
            !selectedFile.name.toLowerCase().endsWith(".pdf")
        ) {
            setFile(null);
            setMessage("Please select a valid PDF file.");
            return;
        }

        setFile(selectedFile);
        setMessage("");
    };

    const handleFileChange = (event) => {
        selectFile(event.target.files[0]);
        event.target.value = "";
    };

    const handleDragOver = (event) => {
        event.preventDefault();
        if (!loading) setDragActive(true);
    };

    const handleDragLeave = (event) => {
        event.preventDefault();
        setDragActive(false);
    };

    const handleDrop = (event) => {
        event.preventDefault();
        setDragActive(false);

        if (loading) return;

        selectFile(event.dataTransfer.files[0]);
    };

    const handleUpload = async () => {
        if (!file || loading) {
            setMessage("Please select a PDF file.");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        try {
            setLoading(true);
            setMessage("");

            const response = await API.post("/upload", formData);

            setMessage(response.data.message);

            onUploadSuccess(response.data);

            setFile(null);

        } catch (error) {
            console.error("Upload Error:", error);

            setMessage(
                error.response?.data?.detail || "Upload failed. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    const formatFileSize = (bytes) => {
        if (bytes < 1024 * 1024) {
            return `${(bytes / 1024).toFixed(1)} KB`;
        }

        return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    };

    const removeFile = () => {
        if (loading) return;
        setFile(null);
        setMessage("");
    };

    return (
        <div className="file-upload">

            {/* Drag and Drop Area */}
            <div
                className={`drop-zone ${dragActive ? "drag-active" : ""}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                <input
                    ref={inputRef}
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={handleFileChange}
                    hidden
                    disabled={loading}
                />

                <div className="upload-icon">
                    <UploadCloud size={32} />
                </div>

                <h3>Drag and drop your PDF here</h3>

                <p>or select a file from your computer</p>

                <button
                    type="button"
                    className="browse-btn"
                    onClick={() => inputRef.current?.click()}
                    disabled={loading}
                >
                    Browse Files
                </button>

                <small>PDF files only</small>
            </div>

            {/* Selected File */}
            {file && (
                <div className="selected-file">

                    <div className="file-info">
                        <div className="pdf-icon">
                            <FileText size={24} />
                        </div>

                        <div className="file-details">
                            <strong>{file.name}</strong>
                            <span>{formatFileSize(file.size)}</span>
                        </div>
                    </div>

                    {!loading && (
                        <button
                            type="button"
                            className="remove-file"
                            onClick={removeFile}
                            aria-label="Remove selected file"
                        >
                            <X size={19} />
                        </button>
                    )}

                </div>
            )}

            {/* Upload Button */}
            <button
                type="button"
                className="upload-btn"
                onClick={handleUpload}
                disabled={loading || !file}
            >
                {loading ? (
                    <>
                        <Loader2 className="spin" size={19} />
                        Processing PDF...
                    </>
                ) : (
                    <>
                        <UploadCloud size={19} />
                        Upload PDF
                    </>
                )}
            </button>

            {/* Message */}
            {message && (
                <div className={`upload-message ${
                    message.toLowerCase().includes("success")
                        ? "success"
                        : "error"
                }`}>
                    {message.toLowerCase().includes("success") ? (
                        <CheckCircle size={18} />
                    ) : (
                        <AlertCircle size={18} />
                    )}

                    <span>{message}</span>
                </div>
            )}

        </div>
    );
}

export default FileUpload;
