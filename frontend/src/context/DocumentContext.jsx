
import { createContext, useContext, useState } from "react";

const DocumentContext = createContext();

export function DocumentProvider({ children }) {
    const [documents, setDocuments] = useState([]);

    const addDocument = (document) => {
        setDocuments((previous) => [
            ...previous,
            document
        ]);
    };

    return (
        <DocumentContext.Provider
            value={{ documents, addDocument }}
        >
            {children}
        </DocumentContext.Provider>
    );
}

export function useDocuments() {
    return useContext(DocumentContext);
}
