
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Dashboard from "./components/Dashboard";
import Documents from "./pages/Documents";
import ChatPage from "./pages/ChatPage";
import Settings from "./pages/Settings";

import { DocumentProvider } from "./context/DocumentContext";

import "./App.css";

function App() {
    return (
        <DocumentProvider>
            <BrowserRouter>
                <div className="app">
                    <Navbar />

                    <div className="app-layout">
                        <Sidebar />

                        <main className="main-content">
                            <Routes>
                                <Route path="/" element={<Dashboard />} />
                                <Route path="/documents" element={<Documents />} />
                                <Route path="/chat" element={<ChatPage />} />
                                <Route path="/settings" element={<Settings />} />
                            </Routes>
                        </main>
                    </div>
                </div>
            </BrowserRouter>
        </DocumentProvider>
    );
}

export default App;
