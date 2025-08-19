import React from 'react'
import Header from './Header'
import Footer from './Footer'

const Layout = ({children}) => {
  return (
    <div className='flex flex-col min-h-screen bg-gray-100'>
        <Header/>
        <main className='flex-grow overflow-auto'>{children}</main>
        <Footer/>
    </div>
  )
}

export default Layout