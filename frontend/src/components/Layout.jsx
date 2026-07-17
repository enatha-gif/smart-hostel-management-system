import Navbar from './Navbar'
import Footer from './Footer'
import './Layout.css'

function Layout({ children }) {
  return (
    <div className="app-shell">
      <div className="app-frame">
        <div className="app-content">
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
      </div>
    </div>
  )
}

export default Layout
