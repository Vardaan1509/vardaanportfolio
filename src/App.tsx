import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import ErrorBoundary from "./components/ErrorBoundary";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// The game is loaded only when someone opens it, so it doesn't slow down the
// portfolio or take it down if something in the game breaks.
const ExploreGame = lazy(() => import("./game/ExploreGame"));

const App = () => (
  <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route
            path="/explore"
            element={
              <Suspense fallback={<div className="fixed inset-0 bg-slate-950" />}>
                <ExploreGame />
              </Suspense>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  </ThemeProvider>
);

export default App;
