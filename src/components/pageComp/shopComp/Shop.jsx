import React from 'react'
import Navbar from '../../reuseableComp/Navbar'
import Hero from './subComponentOfShop/Hero'
import Product from './subComponentOfShop/Product'
import Footer from '../../reuseableComp/Footer'

function Shop() {
    return (
        <div>
            <header>
                <Navbar/>
            </header>
            <main>
                <Hero/>
                <Product/>
            </main>
            <footer>
                <Footer/>
            </footer>
        </div>
    )
}

export default Shop
