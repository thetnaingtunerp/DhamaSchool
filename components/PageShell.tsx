import { Footer } from "./Footer";
import { Header } from "./Header";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
