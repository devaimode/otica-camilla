import type { Metadata } from "next";
import { Lexend, Montserrat } from "next/font/google";
import "./globals.css";

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rede Ótica Camilla",
  description: "Agendamento rápido e fácil para a sua visão.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${lexend.variable} ${montserrat.variable} font-sans antialiased text-dark bg-background`}
      >
        <header className="bg-white shadow-sm border-b border-light/50 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold font-lexend text-dark tracking-tight">Ótica Camilla</h1>
            <nav className="hidden md:flex gap-8">
              <a href="#unidades" className="text-sm font-semibold text-dark hover:text-brand transition-colors">Unidades</a>
              <a href="#agendamento" className="text-sm font-semibold text-dark hover:text-brand transition-colors">Agendamento</a>
            </nav>
          </div>
        </header>

        <main className="min-h-screen">
          {children}
        </main>

        <footer className="bg-dark text-white py-12 border-t-8 border-brand">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-light">
            <p className="font-montserrat">&copy; {new Date().getFullYear()} Rede Ótica Camilla. Todos os direitos reservados.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
