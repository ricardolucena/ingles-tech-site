import React from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { ChatWidget } from "./components/ChatWidget";
import { WhatsappFloating } from "./components/WhatsappFloating";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen gradient-bg">
      <Header />
      <main className="pt-24 pb-16">{children}</main>
      <Footer />
      <ChatWidget />
      <WhatsappFloating />
    </div>
  );
}
