import FooterImg from '../../assets/GlowNest/Footer.jpeg'

export default function FooterC() {
  return (
    <footer className="relative bg-[var(--gn-black)] text-[var(--gn-white)] mt-16">
      {/* Footer Background Image */}
      <img
        src={FooterImg}
        alt="GlowNest Footer Background"
        className="absolute inset-0 w-full h-full object-cover opacity-20"
      />

      {/* Overlay Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row justify-between items-center gap-10">

        {/* CTA Section */}
        <div className="text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to upgrade your home?
          </h2>
          <p className="text-gray-300 mb-6 max-w-sm">
            Join thousands of smart homeowners using GlowNest to simplify their lives.
          </p>
          <button className="bg-[var(--gn-amber)] text-black px-8 py-3 rounded-xl font-bold hover:scale-105 transition">
            Get Started
          </button>
        </div>

        {/* Links Section */}
        <div className="flex flex-col md:flex-row gap-12 text-center md:text-left">
          <div>
            <h4 className="font-bold mb-3">Product</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#features" className="hover:text-[var(--gn-amber)] transition">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-[var(--gn-amber)] transition">How it Works</a></li>
              <li><a href="#pricing" className="hover:text-[var(--gn-amber)] transition">Pricing</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-3">Company</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#about" className="hover:text-[var(--gn-amber)] transition">About Us</a></li>
              <li><a href="#careers" className="hover:text-[var(--gn-amber)] transition">Careers</a></li>
              <li><a href="#contact" className="hover:text-[var(--gn-amber)] transition">Contact</a></li>
            </ul>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 text-center text-gray-500 text-sm py-4 border-t border-gray-800">
        &copy; {new Date().getFullYear()} GlowNest Smart Homes. All rights reserved.
      </div>
    </footer>
  );
}
