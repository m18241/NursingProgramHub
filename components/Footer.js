export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* AdSense Placeholder - Footer */}
        <div className="bg-gray-100 rounded-lg h-28 flex items-center justify-center mb-8">
          <span className="text-gray-400 text-sm">Advertisement (728x90)</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <span className="font-heading font-bold text-lg text-gray-900">NursingGradHub</span>
            </div>
            <p className="text-gray-500 text-sm max-w-md">
              Helping nurses find the right graduate program for their career goals. 
              Search MSN, DNP, PhD and other advanced nursing degrees across the US.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading font-semibold text-gray-900 mb-4">Programs</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="/browse?degree=MSN" className="hover:text-primary">MSN Programs</a></li>
              <li><a href="/browse?degree=DNP" className="hover:text-primary">DNP Programs</a></li>
              <li><a href="/browse?degree=PhD" className="hover:text-primary">PhD Nursing</a></li>
              <li><a href="/browse?degree=MN" className="hover:text-primary">MN Programs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-gray-900 mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><a href="/about" className="hover:text-primary">About Us</a></li>
              <li><a href="/contact" className="hover:text-primary">Contact</a></li>
              <li><a href="/privacy" className="hover:text-primary">Privacy Policy</a></li>
              <li><a href="/terms" className="hover:text-primary">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} NursingGradHub. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
