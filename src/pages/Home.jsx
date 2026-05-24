import MainLayout from '../layouts/MainLayout'
import HeroSection from '../components/home/HeroSection'
import ServicesSection from '../components/home/ServicesSection'
import UpcomingServicesSection from '../components/home/UpcomingServicesSection'
import ResearchersSection from '../components/home/ResearchersSection'
import EventsSection from '../components/home/EventsSection'
import WhyChooseUsSection from '../components/home/WhyChooseUsSection'
import FaqSection from '../components/home/FaqSection'
import Footer from '../components/layout/Footer'
const Home = () => {
  return (
    <MainLayout>
      <HeroSection />
      <ServicesSection />
      <UpcomingServicesSection />
      <EventsSection />
      <ResearchersSection />
      <WhyChooseUsSection />
      <FaqSection />
    </MainLayout>
  )
}

export default Home
