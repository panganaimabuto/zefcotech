import React from 'react'
import About from './pages/About'

import Contact from './pages/Contact'
import Home from './pages/Home'
import portfolio_details from './pages/portfolio_details'
import Portfolio from './pages/Portfolio'
import Services from './pages/Services'
import service_details from './pages/service_details'
import Company from './pages/Company'
import Pricing from './pages/Pricing'
import Faq from './pages/Faq'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Apps from './components/Apps'

function App() {
  return (

    <div>
<Header/>
    <BrowserRouter>
    <Routes>
<Route path='/' element={<Home/>}/>

<Route path='/contact' element={<Contact/>}/>
<Route path='/about' element={<About/>}/>
<Route path='/Company' element={<Company/>}/>
<Route path='/Services' element={<Services/>}/>
<Route path='/Portfolio' element={<Portfolio/>}/>
<Route path='/Pricing' element={<Pricing/>}/>
<Route path='/faq' element={<Faq/>}/>
  </Routes>
    
    </BrowserRouter>
<Footer/>
<Apps/>
</div>
  )
}

export default App