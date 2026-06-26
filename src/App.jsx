import { Contact2 } from 'lucide-react'
import GymAboutSection from './components/about'
import GymGallerySection from './components/gallery'
import GymHeroSection from './components/hero'
import GymPricingSection from './components/pricingCards'
import ContactSection from './components/contact'
import Footer from './components/footer'

function App() {


  return (
    <>
    <GymHeroSection/>
    <GymAboutSection/>
    <GymGallerySection/>
    <GymPricingSection/>
    <ContactSection/>
    <Footer/>
    </>
  )
}

export default App
