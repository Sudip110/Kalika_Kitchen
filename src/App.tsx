import { AppDownloadSection } from "./components/features/AppDownloadSection";
import { ChefSection } from "./components/features/ChefSection";
import { Footer } from "./components/features/Footer";
import { Header } from "./components/features/Header";
import { HeroSection } from "./components/features/HeroSection";
import { MenuSection } from "./components/features/MenuSection";
import { PopularDishesSection } from "./components/features/PopularDishesSection";
import { ReservationSection } from "./components/features/ReservationSection";
import { ServicesSection } from "./components/features/ServicesSection";
import { TestimonialsSection } from "./components/features/TestimonialSection";
import { AppProvider } from "./context/AppProvider";
import './App.css'
 const App: React.FC = () => {
  return (
    <AppProvider>
      <div className="min-h-screen bg-white px-0.5 shadow-2xs">
        <Header />
        <main>
          <HeroSection />
          <PopularDishesSection />
          <ServicesSection />
          <MenuSection />
          <ReservationSection />
          <TestimonialsSection />
          <ChefSection />
          <AppDownloadSection/>
        </main>
        <Footer />
      </div>
    </AppProvider>
  );
};

export default App