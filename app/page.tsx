import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import EventoSection from "@/components/EventoSection";
import TimelineSection from "@/components/TimelineSection";
import ProvisionSection from "@/components/ProvisionSection";
import CapexSection from "@/components/CapexSection";
import AnomaliasSection from "@/components/AnomaliasSection";
import EscenariosSection from "@/components/EscenariosSection";
import MatrizSection from "@/components/MatrizSection";
import RedFlagsSection from "@/components/RedFlagsSection";
import RecuperacionSection from "@/components/RecuperacionSection";
import RecomendacionesSection from "@/components/RecomendacionesSection";

export default function Page() {
  return (
    <main className="min-h-screen bg-white">
      <Nav />
      <Hero />
      <EventoSection />
      <TimelineSection />
      <ProvisionSection />
      <CapexSection />
      <AnomaliasSection />
      <EscenariosSection />
      <MatrizSection />
      <RedFlagsSection />
      <RecuperacionSection />
      <RecomendacionesSection />
    </main>
  );
}
