import AboutMediaOverlay from '@/components/sections/about/AboutMediaOverlay';
import ContactCta from '@/components/sections/contact/ContactCta';
import FeaturesImageBento from '@/components/sections/features/FeaturesImageBento';
import FeaturesMediaCards from '@/components/sections/features/FeaturesMediaCards';
import HeroSplitMediaGrid from '@/components/sections/hero/HeroSplitMediaGrid';
import MetricsFeatureCards from '@/components/sections/metrics/MetricsFeatureCards';
import TeamDetailedCards from '@/components/sections/team/TeamDetailedCards';
import TestimonialOverlayCards from '@/components/sections/testimonial/TestimonialOverlayCards';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroSplitMediaGrid
      tag="C_MY_BEAUTY"
      title="Tu piel merece un cuidado tan único como tú."
      description="Más que tratamientos estéticos, te ofrecemos una experiencia personalizada donde cada detalle está pensado para que te sientas cómoda, escuchada y segura."
      primaryButton={{
        text: "Reservar mi cita",
        href: "#contact",
      }}
      secondaryButton={{
        text: "Ver tratamientos",
        href: "#tratamientos",
      }}
      items={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/blonde-girl-posing-bathroom-with-bath-robe_23-2148147517.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/masseur-taking-care-her-client_23-2149273875.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutMediaOverlay
      tag="Diferenciación"
      title="Aquí no eres una cita más."
      description="Cada persona tiene necesidades diferentes. Por eso dedicamos el tiempo necesario para conocer tu piel, responder tus dudas y diseñar un tratamiento pensado especialmente para ti."
      imageSrc="http://img.b2bpic.net/free-photo/portrait-beautiful-young-woman-with-folded-arms_23-2147876782.jpg"
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="features" data-section="features">
    <SectionErrorBoundary name="features">
          <FeaturesMediaCards
      tag="Beneficios"
      title="¿Qué nos hace diferentes?"
      description="Tu bienestar es nuestra prioridad absoluta."
      items={[
        {
          title: "Atención personalizada",
          description: "Tratamientos diseñados exclusivamente para ti.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-cleaning-with-lemon_23-2148883424.jpg",
        },
        {
          title: "Ambiente relajante",
          description: "Un espacio limpio, tranquilo y diseñado para tu paz.",
          imageSrc: "http://img.b2bpic.net/free-photo/serene-spa-room_23-2151934180.jpg",
        },
        {
          title: "Productos profesionales",
          description: "Solo utilizamos insumos de la más alta calidad.",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-beauty-products-different-recipients_23-2148761429.jpg",
        },
        {
          title: "Seguimiento continuo",
          description: "Te acompañamos a mantener tus resultados a largo plazo.",
          imageSrc: "http://img.b2bpic.net/free-photo/creative-portrait-young-adult_23-2149202889.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="tratamientos" data-section="tratamientos">
    <SectionErrorBoundary name="tratamientos">
          <FeaturesImageBento
      tag="Servicios"
      title="Nuestros tratamientos"
      description="Experiencias de cuidado diseñadas para resaltar tu belleza natural."
      items={[
        {
          title: "Facial Hidratante",
          description: "Devuelve luminosidad e hidratación profunda.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-lying-cosmetologist-s-table-rejuvenation-procedure_343596-83.jpg",
        },
        {
          title: "Microneedling",
          description: "Estimula el colágeno para una piel más firme.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-having-cosmetic-treatment_23-2148825308.jpg",
        },
        {
          title: "Limpieza Facial",
          description: "Elimina impurezas y renueva tu piel.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautician-doing-face-beauty-routine-female-client_23-2148875486.jpg",
        },
        {
          title: "Peeling Químico",
          description: "Renovación celular profunda.",
          imageSrc: "http://img.b2bpic.net/free-photo/person-getting-micro-needling-beauty-treatment_23-2149334263.jpg",
        },
        {
          title: "Tratamiento Anti-Edad",
          description: "Cuidado especializado para líneas de expresión.",
          imageSrc: "http://img.b2bpic.net/free-photo/senior-female-getting-laser-ultrasound-face-treatment-medical-center_181624-53264.jpg",
        },
        {
          title: "Drenaje Facial",
          description: "Desinflamación y contorno definido.",
          imageSrc: "http://img.b2bpic.net/free-photo/african-american-woman-applying-makeup-by-makeup-artist-beauty-saloon_627829-4574.jpg",
        },
        {
          title: "Consulta Inicial",
          description: "Evaluación personalizada de tu piel.",
          imageSrc: "http://img.b2bpic.net/free-photo/girl-receiving-facial-treatment-beauty-salon_23-2148194183.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsFeatureCards
      tag="Logros"
      title="Nuestra experiencia"
      description="Resultados respaldados por nuestra dedicación constante."
      metrics={[
        {
          value: "300+",
          title: "Clientas felices",
          features: [
            "Clientas satisfechas",
            "Atención humana",
            "Resultados reales",
          ],
        },
        {
          value: "5★",
          title: "Calificación",
          features: [
            "Promedio de excelencia",
            "Servicio premium",
            "Confianza",
          ],
        },
        {
          value: "100%",
          title: "Personalización",
          features: [
            "Atención única",
            "Sin citas genéricas",
            "Adaptación total",
          ],
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="team" data-section="team">
    <SectionErrorBoundary name="team">
          <TeamDetailedCards
      tag="Especialista"
      title="Conoce a tu especialista"
      description="Hola, soy Camila. Mi misión es que te sientas escuchada, cuidada y que salgas con más confianza en ti misma."
      members={[
        {
          name: "Camila",
          role: "Especialista en Estética",
          description: "Creo que los mejores resultados comienzan con una atención cercana, profesional y totalmente personalizada.",
          socialLinks: [],
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-pink-face-roller-gua-sha_23-2149357163.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialOverlayCards
      tag="Testimonios"
      title="Lo que dicen nuestras clientas"
      description="Historias reales de transformación y cuidado."
      testimonials={[
        {
          name: "Lucía P.",
          role: "Cliente",
          company: "C_MY_BEAUTY",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-studio-front-view_23-2148846674.jpg",
        },
        {
          name: "Ana G.",
          role: "Cliente",
          company: "C_MY_BEAUTY",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beauty-skin-care-close-up-portrait-beautiful-woman-looking-mirror-touching-her-clear-g_1258-127194.jpg",
        },
        {
          name: "Sofía M.",
          role: "Cliente",
          company: "C_MY_BEAUTY",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-smiley-woman-posing_23-2148941396.jpg",
        },
        {
          name: "Valeria R.",
          role: "Cliente",
          company: "C_MY_BEAUTY",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-blond-woman-with-trendy-hairstyle_23-2149430870.jpg",
        },
        {
          name: "Elena D.",
          role: "Cliente",
          company: "C_MY_BEAUTY",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-caucasian-woman-applying-mask-her-face-with-two-fingers-sign-white-background_1258-137040.jpg",
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Agenda tu experiencia"
      text="1️⃣ Agenda tu cita hoy y empieza tu camino al bienestar."
      primaryButton={{
        text: "WhatsApp",
        href: "https://wa.me/yournumber",
      }}
      secondaryButton={{
        text: "Instagram",
        href: "https://instagram.com/c_my_beauty",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
