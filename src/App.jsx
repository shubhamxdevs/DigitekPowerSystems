import { Route, Routes, useLocation } from 'react-router-dom'
import Header, { Footer } from './components/Header'
import Hero from './components/Hero'
import Catalogue from './components/Catalogue'
import Contact from './components/Contact'
import { Applications, Solution, Solutions } from './components/Applications'
import { Services, Service, Resources } from './components/Services'
import { Company, Stats, Why, Work } from './components/Company'
import Product, { Showcase } from './components/Product'
import Finder from './components/Finder'
import NavigationEffects from './components/NavigationEffects'
import { CTA, Missing } from './components/Shared'

function Home() {
  return (
    <div className="home-page">
      <Hero />
      <Stats />
      <Showcase />
      <Why />
      <Applications />
      <Services home />
      <Work />
      <Resources home />
      <CTA />
    </div>
  )
}

export default function App() {
  const location = useLocation()
  return (
    <>
      <NavigationEffects />
      <Header />
      <main
        id="main"
        tabIndex={-1}
        className={
          'outline-none! pt-[66px] ' + (location.pathname === '/' ? 'nav:pt-0' : 'nav:pt-20')
        }
      >
        <Routes>
          <Route index element={<Home />} />
          <Route path="products" element={<Catalogue />} />
          <Route path="products/:slug" element={<Product />} />
          <Route path="finder" element={<Finder />} />
          <Route path="solutions" element={<Solutions />} />
          <Route path="solutions/:id" element={<Solution />} />
          <Route path="services" element={<Services />} />
          <Route path="services/:id" element={<Service />} />
          <Route path="company" element={<Company />} />
          <Route path="resources" element={<Resources />} />
          <Route path="enquiry" element={<Contact key={location.search} />} />
          <Route path="*" element={<Missing />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
