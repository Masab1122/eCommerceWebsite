import React from 'react'
import Navbar from '../../reuseableComp/Navbar'
import Hero from './subComponents/Hero'
import BrowseTheRange from './subComponents/BrowseTheRange'
import Product from './subComponents/Product'
import ImageSlider from './subComponents/ImageSlider'
import Furniture from './subComponents/Furniture'
import Footer from '../../reuseableComp/Footer'
// import Footer from '../../reuseableComp/Footer'

function Home() {
    return (
        <div>
            <header>
                <Navbar/>
            </header>
            <main>
                <Hero/>
                <BrowseTheRange/>
                <Product/>
                <ImageSlider/>
                <Furniture/>
            </main>
            <footer>
                <Footer/>
            </footer>
        </div>
    )
}

export default Home
