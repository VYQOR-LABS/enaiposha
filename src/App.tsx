import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Mission from './components/Mission'
import Values from './components/Values'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Community from './components/Community'
import Footer from './components/Footer'
import Reveal from './components/Reveal'

export default function App() {
  return (
    <div className="font-sans leading-[1.6] text-[#17241c]">
      <Header />
      <main>
        <Hero />
        <Reveal><About /></Reveal>
        <Reveal><Mission /></Reveal>
        <Reveal><Values /></Reveal>
        <Reveal><Gallery /></Reveal>
        <Reveal><Testimonials /></Reveal>
        <Reveal><Community /></Reveal>
      </main>
      <Footer />
    </div>
  )
}
