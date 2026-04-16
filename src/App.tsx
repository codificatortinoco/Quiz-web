import { Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { Page1 } from "./pages/Page 1";
import { Page2 } from "./pages/Page 2";

import "./App.css";

function App() {
  return (
    <ThemeProvider>
      <Routes>
        <Route path="/Page1" element={<Page1 />} />
        <Route path="/Page2" element={<Page2 />} />
      </Routes>
    </ThemeProvider>
  );
}

export default App;
