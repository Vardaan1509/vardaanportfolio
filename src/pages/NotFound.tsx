import { Link } from "react-router-dom";

const NotFound = () => (
  <main className="min-h-screen flex items-center justify-center bg-background px-6">
    <div className="text-center space-y-4">
      <p className="text-sm font-medium text-muted-foreground tracking-widest">404</p>
      <h1 className="text-3xl lg:text-4xl font-bold text-foreground tracking-tight">This page doesn't exist.</h1>
      <p className="text-muted-foreground">The link may be broken, or the page may have moved.</p>
      <div className="flex justify-center gap-3 pt-2">
        <Link
          to="/"
          className="px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          Back to home
        </Link>
        <Link
          to="/explore"
          className="px-5 py-2.5 rounded-lg border border-border text-foreground text-sm font-medium hover:bg-accent transition-colors"
        >
          Play the game
        </Link>
      </div>
    </div>
  </main>
);

export default NotFound;
