import Hero1 from "./assets/GlowNest/Hero1.jpeg";
import Hero2 from "./assets/GlowNest/Hero2.jpeg";
import Hero3 from "./assets/GlowNest/Hero3.jpeg";
import Hero4 from "./assets/GlowNest/Hero4.jpeg";
import Hero5 from "./assets/GlowNest/Hero5.jpeg";
import Featured1 from "./assets/GlowNest/Featured1.jpeg";
import Featured2 from "./assets/GlowNest/Featured2.jpeg";
import Header from "./assets/GlowNest/Header.jpeg";
import Footer from "./assets/GlowNest/Footer.jpeg";
import CTA from "./assets/GlowNest/CTA.jpeg";

import FooterC from "./components/FooterC/FooterC";
import HeaderC from "./components/HeaderC/HeaderC";

export default function App() {
  const features = [
    ["Smart Living", "Control all devices from your phone.", Featured1],
    ["Energy Saving", "Reduce your energy footprint automatically.", Featured2],
    ["Automated Security", "Real-time alerts & smart locks.", Featured1],
    ["Custom Schedules", "Personalize your home routines.", Featured2],
    ["Voice Integration", "Works with Alexa & Google Home.", Featured1],
  ];

  const testimonials = [
    ["Alice R.", "GlowNest made my home smarter in days!"],
    ["Brian K.", "I love how intuitive the app is."],
    ["Sophie L.", "The energy savings are real and noticeable."],
  ];

  return (
    <div className="bg-[var(--gn-black)] text-[var(--gn-white)]">
      {/* HEADER SECTION */}
      <HeaderC />

      {/* HERO SECTION */}
      <section className="relative flex flex-col justify-center items-center text-center px-6 pt-20 pb-20 md:pt-32 md:pb-32 overflow-hidden">
        <img
          src={Hero1}
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          alt=""
        />
        <div className="relative z-10 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
            Smarter Homes.
            <br /> Effortless Living.
          </h1>
          <p className="text-gray-300 mb-6">
            Control lighting, climate, and security from one simple app — built
            for modern living.
          </p>
          <button className="bg-[var(--gn-amber)] text-black px-8 py-3 rounded-xl font-bold hover:scale-105 transition">
            Get Early Access
          </button>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="bg-[var(--gn-gray)] py-16 px-6">
        <div className="relative max-w-6xl mx-auto grid md:grid-cols-3 gap-12 text-center">
          {features.map(([title, desc, img], idx) => (
            <div
              key={idx}
              className="p-10 rounded-2xl bg-black/60 backdrop-blur shadow-2xl flex flex-col items-center"
            >
              <img
                src={img}
                alt={title}
                className="w-24 h-24 mb-4 rounded-xl object-cover"
              />
              <h3 className="text-xl font-bold mb-3">{title}</h3>
              <p className="text-gray-400">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-4xl font-bold mb-12">How GlowNest Works</h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
          <div className="p-8 rounded-xl bg-black/40 backdrop-blur shadow-xl">
            <img
              src={Hero3}
              alt="Install Devices"
              className="w-full h-40 object-cover rounded mb-4"
            />
            <h4 className="font-bold mb-2">Install Devices</h4>
            <p className="text-gray-400">
              Quick setup in every room of your home.
            </p>
          </div>
          <div className="p-8 rounded-xl bg-black/40 backdrop-blur shadow-xl">
            <img
              src={Hero4}
              alt="Connect to App"
              className="w-full h-40 object-cover rounded mb-4"
            />
            <h4 className="font-bold mb-2">Connect to App</h4>
            <p className="text-gray-400">
              Manage all devices from one simple app.
            </p>
          </div>
          <div className="p-8 rounded-xl bg-black/40 backdrop-blur shadow-xl">
            <img
              src={Hero5}
              alt="Automate & Enjoy"
              className="w-full h-40 object-cover rounded mb-4"
            />
            <h4 className="font-bold mb-2">Automate & Enjoy</h4>
            <p className="text-gray-400">
              Set schedules, routines, and smart triggers.
            </p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 px-6 bg-[var(--gn-black)] text-center">
        <h2 className="text-4xl font-bold mb-12">What Customers Say</h2>
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          {testimonials.map(([name, quote], idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl bg-[var(--gn-gray)] shadow-lg"
            >
              <p className="text-gray-300 mb-4">"{quote}"</p>
              <span className="font-bold">{name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA IMAGE */}
      <section className="py-16 px-6 text-center">
        <img
          src={CTA}
          alt="Call to Action"
          className="mx-auto mb-8 rounded-xl w-full max-w-4xl object-cover"
        />
        <h2 className="text-4xl font-bold mb-4">
          Join Thousands Upgrading Their Homes
        </h2>
        <p className="text-gray-300 mb-10">
          Get early access to GlowNest today and simplify your life.
        </p>
        <button className="bg-[var(--gn-amber)] text-black px-12 py-4 rounded-xl font-bold hover:scale-105 transition">
          Join the Waitlist
        </button>
      </section>

      <FooterC />
    </div>
  );
}
