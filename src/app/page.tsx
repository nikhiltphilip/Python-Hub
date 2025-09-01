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
import StringOperations from '@/components/StringOperations'
import LoopsBasics from '@/components/LoopsBasics'
import AsciiHandling from '@/components/AsciiHandling'
import ListsBasics from '@/components/ListsBasics'
import TuplesBasics from '@/components/TuplesBasics'
import SetsBasics from '@/components/SetsBasics'
import DictionariesBasics from '@/components/DictionariesBasics'
import FunctionsBasics from '@/components/FunctionsBasics'
import ModulesBasics from '@/components/ModulesBasics'
import FileHandling from '@/components/FileHandling'
import ErrorHandling from '@/components/ErrorHandling'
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

      {/* July 28-31: Advanced Topics */}
      <StringOperations />
      <LoopsBasics />
      <AsciiHandling />

      {/* August 1-7: Data Structures */}
      <ListsBasics />
      <TuplesBasics />
      <SetsBasics />
      <DictionariesBasics />

      {/* August 7-14: Advanced Programming */}
      <FunctionsBasics />
      <ModulesBasics />
      <FileHandling />
      <ErrorHandling />

      <Footer />
    </div>
  )
}
