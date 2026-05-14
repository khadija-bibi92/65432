"use client";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 text-gray-800">

      {/* Navbar */}
      <header className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <h1 className="text-3xl font-bold text-pink-600">
            Khadija Portfolio
          </h1>

          <nav className="flex gap-6 text-sm font-semibold">
            <a href="#home" className="hover:text-pink-600">
              Home
            </a>

            <a href="#about" className="hover:text-pink-600">
              About
            </a>

            <a href="#projects" className="hover:text-pink-600">
              Projects
            </a>

            <a href="#gallery" className="hover:text-pink-600">
              Gallery
            </a>

            <a href="#contact" className="hover:text-pink-600">
              Contact
            </a>
          </nav>

        </div>
      </header>

      {/* Hero Banner */}
      <section
        id="home"
        className="pt-32 pb-20 px-6"
      >

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div>

            <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Hi, I’m{" "}
              <span className="text-pink-600">
                Khadija Ashraf
              </span>
            </h2>

            <p className="text-lg text-gray-600 leading-8 mb-8">
              Frontend & AI Developer building modern websites
              using Next.js, TypeScript and Tailwind CSS.
            </p>

            <button className="bg-pink-600 hover:bg-pink-700 text-white px-7 py-3 rounded-2xl">
              Explore Portfolio
            </button>

          </div>

          {/* Banner */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop"
              alt="Banner"
              className="rounded-3xl shadow-2xl w-full h-[450px] object-cover"
            />
          </div>

        </div>

      </section>

      {/* About */}
      <section
        id="about"
        className="bg-white py-20 px-6"
      >

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          {/* Picture 1 */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1200&auto=format&fit=crop"
              alt="Profile"
              className="rounded-3xl shadow-xl w-full h-[380px] object-cover"
            />
          </div>

          <div>

            <h3 className="text-4xl font-bold mb-6">
              About Me
            </h3>

            <p className="text-gray-600 leading-8 mb-6">
              I create beautiful responsive websites and modern UI
              designs using Next.js and Tailwind CSS.
            </p>

            <p className="text-gray-600 leading-8">
              Passionate about frontend development and AI projects.
            </p>

          </div>

        </div>

      </section>

      {/* Projects */}
      <section
        id="projects"
        className="py-20 px-6"
      >

        <div className="max-w-7xl mx-auto">

          <h3 className="text-4xl font-bold text-center mb-14">
            My Projects
          </h3>

          <div className="grid md:grid-cols-3 gap-8">

            {/* Picture 2 */}
            <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

              <img
                src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1200&auto=format&fit=crop"
                alt="Project"
                className="w-full h-56 object-cover"
              />

              <div className="p-6">

                <h4 className="text-2xl font-bold mb-4">
                  Portfolio Website
                </h4>

                <p className="text-gray-600 leading-7">
                  Responsive portfolio website using Next.js.
                </p>

              </div>

            </div>

            {/* Card */}
            <div className="bg-white p-8 rounded-3xl shadow-lg">

              <h4 className="text-2xl font-bold mb-4 text-pink-600">
                E-Commerce UI
              </h4>

              <p className="text-gray-600 leading-7">
                Modern shopping website frontend design.
              </p>

            </div>

            {/* Card */}
            <div className="bg-white p-8 rounded-3xl shadow-lg">

              <h4 className="text-2xl font-bold mb-4 text-pink-600">
                AI Website
              </h4>

              <p className="text-gray-600 leading-7">
                AI startup landing page with modern layout.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Extra Gallery Section */}
      <section
        id="gallery"
        className="bg-white py-20 px-6"
      >

        <div className="max-w-7xl mx-auto">

          <h3 className="text-4xl font-bold text-center mb-14">
            My Gallery
          </h3>

          <div className="grid md:grid-cols-2 gap-8">

            {/* Extra Picture 3 */}
            <img
              src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop"
              alt="Coding"
              className="rounded-3xl shadow-xl w-full h-[350px] object-cover"
            />

            {/* Extra Picture 4 */}
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop"
              alt="Team"
              className="rounded-3xl shadow-xl w-full h-[350px] object-cover"
            />

          </div>

        </div>

      </section>

      {/* Contact */}
      <section
        id="contact"
        className="bg-pink-600 text-white py-20 px-6"
      >

        <div className="max-w-4xl mx-auto text-center">

          <h3 className="text-4xl font-bold mb-6">
            Contact Me
          </h3>

          <p className="text-lg mb-10">
            Let’s create something amazing together.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center">

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full md:w-[350px] px-5 py-3 rounded-xl text-black outline-none"
            />

            <button className="bg-black hover:bg-gray-900 px-7 py-3 rounded-xl">
              Send Message
            </button>

          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center py-5">
        <p>
          © 2026 Khadija Ashraf. All Rights Reserved.
        </p>
      </footer>

    </main>
  );
}