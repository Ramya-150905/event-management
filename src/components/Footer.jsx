import { Link } from 'react-router-dom'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Service', to: '/services' },
  { label: 'Package', to: '/packages' },
  { label: 'Contact', to: '/contact' },
]

function Footer() {
  return (
    // 
    <footer className="bg-gray-950 py-10 mt-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 px-6">
          <div>
            <img src="https://image2url.com/images/1765605529285-33771fe9-cd34-4e39-b0c1-ff618c97aa26.png" className="w-32 mb-4" />
            <p className="font-semibold">...AaRaN Events...</p>

            <div className="flex gap-4 mt-4 text-xl">
              <i className="fa-brands fa-facebook"></i>
              <i className="fa-brands fa-instagram"></i>
              <i className="fa-brands fa-youtube"></i>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>🏠 <Link to="/">Home</Link></li>
              <li>👤 <Link to="/about">About Us</Link></li>
              <li>🛠 <Link to="/services">Services</Link></li>
              <li>🎁 <Link to="/packages">Package</Link></li>
              <li>📞 <Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <p>📞 9876543210</p>
            <p>📧 aaran.events@gmail.com</p>
            <p>🌐 aaran.events@210.com</p>
          </div>
        </div>

        <p className="text-center text-sm mt-10 opacity-80">
          © 2025 | AaRaN Events | All Rights Reserved
        </p>
      </footer>
  )
}

export default Footer











