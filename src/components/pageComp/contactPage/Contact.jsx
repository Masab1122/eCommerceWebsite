import React from 'react'
import Navbar from '../../reuseableComp/Navbar'
import Hero from './subCompOfContact/Hero'
import Acheivement from '../../reuseableComp/Acheivement'
import Footer from '../../reuseableComp/Footer'
import Form from '../contactPage/subCompOfContact/Form'

function Contact() {
    return (
        <div>
            <header>
                <Navbar />
            </header>
            <main>
                <Hero />
                <Form/>
                <Acheivement/>
            </main>
            <footer>
                <Footer/>
            </footer>
        </div>
    )
}

export default Contact
