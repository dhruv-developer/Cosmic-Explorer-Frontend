import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Explorer from "./pages/Explorer";
import Datasets from "./pages/Datasets";
import Catalogs from "./pages/Catalogs";
import Blogs from "./pages/Blogs";
import Docs from "./pages/Docs";
import Account from "./pages/Account";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/explorer/:datasetId" element={<Explorer />} />
          <Route path="/datasets" element={<Datasets />} />
          <Route path="/catalogs" element={<Catalogs />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/docs" element={<Docs />} />
          <Route path="/account" element={<Account />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
