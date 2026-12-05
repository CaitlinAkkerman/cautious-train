import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Certificates from "./pages/Certificates";
import { ThemeProvider } from "@/components/theme-provider";

export default function App() {
  return (
    <ThemeProvider>
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="animate-blob absolute -left-32 top-1/4 h-[28rem] w-[28rem] rounded-full bg-neon opacity-40 blur-3xl" />
        <div className="animate-blob absolute left-1/3 top-2/3 h-[26rem] w-[26rem] rounded-full bg-acid opacity-20 blur-3xl" />
        <div className="animate-blob absolute -right-24 top-1/2 h-[30rem] w-[30rem] rounded-full bg-pastel-lilac opacity-25 blur-3xl" />
      </div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/certificates" element={<Certificates />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
