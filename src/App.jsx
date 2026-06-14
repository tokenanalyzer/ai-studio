import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AISprint from './components/AISprint'
import WarpSpeed from './components/WarpSpeed'
import TeamSection from './components/TeamSection'
import Footer from './components/Footer'

function App() {
  return (
    <div className="relative min-h-screen w-full bg-ink font-body text-bone">
      <Navbar />
      <main>
        <HeroSection />
        <AISprint />
        <WarpSpeed />
        <TeamSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
