import React from 'react';
import { useContext } from 'react';
import Navbar from '../../reuseableComp/Navbar';
import Acheivement from '../../reuseableComp/Acheivement';
import Footer from '../../reuseableComp/Footer';
import Hero from './subCompOfCart/Hero';
import CartDetail from './subCompOfCart/CartDetail';

function CartProd() {

    return (
        <div>
            <header>
                <Navbar/>
            </header>
            <main>
                <Hero/>
                <CartDetail/>
                <Acheivement/>
            </main>
            <footer>
                <Footer/>
            </footer>
        </div>
    )
}

export default CartProd
