import Navbar from './components/layout/Navbar'
import About from './components/sections/About/About'
import Categories from './components/sections/Categories/Categories'
import CompetitionDisciplines from './components/sections/CompetitionDisciplines/CompetitionDisciplines'
import Competitions from './components/sections/Competitions/Competitions'
import Footer from './components/sections/Footer/Footer'
import Hero from './components/sections/Hero/Hero'
import JoinEcosystem from './components/sections/JoinEcosystem/JoinEcosystem'
import Sponsors from './components/sections/Sponsors/Sponsors'
import UserJourney from './components/sections/UserJourney/UserJourney'
import WhyRegister from './components/sections/WhyRegister/WhyRegister'

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main id="top" className="pb-20">
        <Hero />
        <Competitions />
        <UserJourney />
        <About />
        <Categories />
        <CompetitionDisciplines />
        <WhyRegister />
        <JoinEcosystem />
        <Sponsors />
      </main>
      <Footer />
    </div>
  )
}

export default App
