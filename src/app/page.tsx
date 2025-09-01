import Header from '@/components/Header'
import Hero from '@/components/Hero'
import WhatIsProgramming from '@/components/WhatIsProgramming'
import ComputerBasics from '@/components/ComputerBasics'
import SoftwareSection from '@/components/SoftwareSection'
import DataTypesBasics from '@/components/DataTypesBasics'
import OperatorsAndLogic from '@/components/OperatorsAndLogic'
import NumberSystems from '@/components/NumberSystems'
import OperatingSystems from '@/components/OperatingSystems'
import LanguageEvolution from '@/components/LanguageEvolution'
import WhyPython from '@/components/WhyPython'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Header />
      <Hero />
      <WhatIsProgramming />
      <ComputerBasics />
      <SoftwareSection />
      <DataTypesBasics />
      <OperatorsAndLogic />
      <NumberSystems />
      <OperatingSystems />
      <LanguageEvolution />
      <WhyPython />
      <Footer />
    </div>
  )
}
