import { motion } from 'framer-motion'
import HeroSection from '../components/HeroSection'
import AISprint from '../components/AISprint'
import ServicesSection from '../components/ServicesSection'
import Testimonials from '../components/Testimonials'
import WarpSpeed from '../components/WarpSpeed'
import TeamSection from '../components/TeamSection'
import LeadForm from '../components/LeadForm'
import Footer from '../components/Footer'

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.4 } },
  exit: { opacity: 0, transition: { duration: 0.25 } },
}

export default function Home() {
  return (
    <motion.main variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <HeroSection />
      <AISprint />
      <ServicesSection />
      <Testimonials />
      <WarpSpeed />
      <TeamSection />
      <LeadForm />
      <Footer />
    </motion.main>
  )
}
