import { useState } from "react";
import { FooterSite } from "./FooterSite";
import { BodySite } from "./BodySite";
import { HeaderSite } from "./HeaderSite";
import { ContactSite } from "./ContactSite";
import type { View } from "./Types";

export default function App() {
  const [view, setView] = useState<View>("landing");

  return (
    <div className="bg-white min-h-screen">
      <HeaderSite onNavigate={setView} />
      {view === "landing" ? (
        <BodySite onNavigate={setView} />
      ) : (
        <ContactSite />
      )}
      <FooterSite />
    </div>
  );
}