import { Separator } from "@/components/ui/separator"

export function Footer() {
  return (
    <footer className="bg-foreground text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="text-2xl">🌿</div>
              <div className="font-bold text-xl">Swadeshi MedHub</div>
            </div>
            <p className="text-sm text-gray-300 mb-4">
              Your trusted partner for authentic Ayurvedic medicines, supporting Atmanirbhar Bharat through traditional
              healthcare.
            </p>
            <p className="text-xs text-gray-400">In partnership with AyurSutra Panchakarma Management System</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="#" className="hover:text-white">
                  Categories
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Smart Consultation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Partner Stores
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="font-semibold mb-4">Policies</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="#" className="hover:text-white">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Return Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Shipping Info
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <div className="space-y-2 text-sm text-gray-300">
              <p>📞 +91 1800-123-4567</p>
              <p>✉️ support@swadeshimedhub.com</p>
              <p>🕒 Mon-Sat: 9AM-8PM</p>
              <p>📍 Chhatrapati Sambhaji Nagar, India</p>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-gray-700" />

        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-gray-400 mb-4 md:mb-0">© 2025 Swadeshi MedHub. All rights reserved.</div>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-white">
              Become a Partner Store
            </a>
            <a href="#" className="text-gray-400 hover:text-white">
              Partner Login
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
