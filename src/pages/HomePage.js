
import React from 'react'

import BannerCarousel from '../components/Carousel/BannerCarousel'
import Images from '../components/Images/Images'
import HisFashionUniverse from '../components/HomePageSections/HisFashionUniverse'
import HerFashionUniverse from '../components/HomePageSections/HerFashionUniverse'
import Cards from '../components/HomePageSections/Cards'
import NextGenFashion from '../components/HomePageSections/NextGenFashion'
import WestsideStore from '../components/HomePageSections/WestsideStore'
import PromoBanner1 from '../components/HomePageSections/PromBanner1'
//import PromoBanner2 from '../components/HomePageSections/PromoBanner2'
import PromoBanner3 from '../components/HomePageSections/PromoBanner3'
import Products from '../components/HomePageSections/Products'
import SafeCard from '../components/SafeCard/SafeCard'


function HomePage() {
  return (<>
  
    <div>
      <BannerCarousel/>
      <Images/>
      <HisFashionUniverse/>
      <PromoBanner1/>
      <WestsideStore/>
      <Cards/>
      <HerFashionUniverse/>
      <NextGenFashion/>
      <PromoBanner3/>
      <Products/>
      <SafeCard/>
     
    </div>
    </>
  )
}

export default HomePage
