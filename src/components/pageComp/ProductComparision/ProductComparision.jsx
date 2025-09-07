import React from 'react';
import Navbar from '../../reuseableComp/Navbar';
import Footer from '../../reuseableComp/Footer';
import Achievement from '../../reuseableComp/Acheivement';
import Hero from './Hero';
import ProCompareDetail from './ProCompareDetail';

function ProductComparision() {
    return (
        <div>
            <nav>
                <Navbar />
            </nav>
            <main>
                <Hero />
                <ProCompareDetail/>
                <Achievement />
            </main>
            <footer>
                <Footer />
            </footer>

        </div>
    )
}

export default ProductComparision
