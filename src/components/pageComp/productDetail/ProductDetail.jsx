// import React, { useEffect, useState } from 'react';
import Footer from '../../reuseableComp/Footer';
import Navbar from '../../reuseableComp/Navbar';
import Detail from './subCompOfDetail/Detail';


function ProductDetail() {

    return (
        <div>
            <header>
                <Navbar />
            </header>
            <main>
                <Detail />
            </main>
            <footer>
                <Footer/>
            </footer>

        </div>
    )
}

export default ProductDetail
