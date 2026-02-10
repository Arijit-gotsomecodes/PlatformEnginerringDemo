import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhatIsPE from './components/WhatIsPE'
import CorePillars from './components/CorePillars'
import IDPDashboard from './components/IDPDashboard'
import HowIDPWorks from './components/HowIDPWorks'
import TechStack from './components/TechStack'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhatIsPE />
        <CorePillars />
        <IDPDashboard />
        <HowIDPWorks />
        <TechStack />
      </main>
      <Footer />
    </>
  )
}

export default App
