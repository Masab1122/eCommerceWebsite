import React from 'react';
import Navbar from '../../reuseableComp/Navbar';
import Hero from './subComp/Hero';
import CheckOutForm from './subComp/CheckOutForm';
import Acheivement from '../../reuseableComp/Acheivement';
import Footer from '../../reuseableComp/Footer';

function CheckOut() {
    return (
        <div>
            <header>
                <Navbar/>
            </header>
            <main>
                <Hero/>
                <CheckOutForm/>
                <Acheivement/>
            </main>
            <footer>
                <Footer/>
            </footer>
        </div>
    )
}

export default CheckOut
