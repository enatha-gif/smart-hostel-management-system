import Navbar from './Navbar'
import Sidebar from './Sidebar'
import Footer from './Footer'
import './Layout.css'

function Layout({ children }) {
  return (
    <div className="app-shell">
      <div className="app-frame">
        <Sidebar />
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
