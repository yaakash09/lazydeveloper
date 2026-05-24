import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const MainLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen w-full flex-col items-center">
      <Navbar />

      <main className="w-full">{children}</main>

      <Footer />
    </div>
  )
}

export default MainLayout
