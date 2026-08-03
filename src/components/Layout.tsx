import FooterSimpleCard from '@/components/sections/footer/FooterSimpleCard';
import NavbarDropdown from '@/components/ui/NavbarDropdown';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
  {
    "name": "Inicio",
    "href": "#hero"
  },
  {
    "name": "Tratamientos",
    "href": "#tratamientos"
  },
  {
    "name": "Nosotros",
    "href": "#about"
  },
  {
    "name": "Contacto",
    "href": "#contact"
  },
  {
    "name": "Features",
    "href": "#features"
  },
  {
    "name": "Metrics",
    "href": "#metrics"
  },
  {
    "name": "Team",
    "href": "#team"
  }
];

  return (
    <StyleProvider buttonVariant="expand" siteBackground="noise" heroBackground="cornerGlow">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarDropdown
      logo="This was the best facial I ever had! Camila is professional, knowledgeable and attentive to client needs. She was able to correct a problem in one visit that multiple other estheticians could not. I’m so impressed. I will definitely be going back to her!"
      ctaButton={{
        text: "Reservar cita",
        href: "#contact",
      }}
     navItems={navItems} />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterSimpleCard
      brand="This was the best facial I ever had! Camila is professional, knowledgeable and attentive to client needs. She was able to correct a problem in one visit that multiple other estheticians could not. I’m so impressed. I will definitely be going back to her!"
      columns={[
        {
          title: "Links",
          items: [
            {
              label: "Inicio",
              href: "#hero",
            },
            {
              label: "Tratamientos",
              href: "#tratamientos",
            },
          ],
        },
        {
          title: "Contacto",
          items: [
            {
              label: "WhatsApp",
              href: "https://wa.me/yournumber",
            },
            {
              label: "Instagram",
              href: "#",
            },
          ],
        },
      ]}
      copyright="© 2024 This was the best facial I ever had! Camila is professional, knowledgeable and attentive to client needs. She was able to correct a problem in one visit that multiple other estheticians could not. I’m so impressed. I will definitely be going back to her!. Todos los derechos reservados."
      links={[
        {
          label: "Privacidad",
          href: "#",
        },
        {
          label: "Términos",
          href: "#",
        },
      ]}
    />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}
