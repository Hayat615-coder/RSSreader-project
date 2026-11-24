import "./App.css";
import RSS from "./pages/RSS";
import { Route, BrowserRouter, Routes } from "react-router";

function App() {
  <BrowserRouter>
    <Routes>
      <Route path="rss" element={<RSS />} />
    </Routes>
  </BrowserRouter>;

  return <></>;
}

export default App;
