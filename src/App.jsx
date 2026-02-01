import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ChatPage from "./pages/ChatPage";
import Programs from "./pages/Programs";
import Leads from "./pages/Leads";

function App() {
  return (
    <>
      {/* Simple Navigation */}
      <nav style={{ padding: "10px", background: "#f5f5f5" }}>
        <Link to="/" style={{ marginRight: "15px" }}>AI Assistant</Link>
        <Link to="/admin/programs" style={{ marginRight: "15px" }}>Programs</Link>
        <Link to="/admin/leads">Leads</Link>
      </nav>

      <Routes>
        {/* Task 1 */}
        <Route path="/" element={<ChatPage />} />

        {/* Task 2 */}
        <Route path="/admin/programs" element={<Programs />} />
        <Route path="/admin/leads" element={<Leads />} />
      </Routes>
    </>
  );
}

export default App;
