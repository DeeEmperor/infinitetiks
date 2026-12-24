import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { CompanyProfile } from './components/CompanyProfile'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#111827]">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <CompanyProfile />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
