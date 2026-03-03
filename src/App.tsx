// src/App.tsx
function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">Ali Mubarak</h1>
          <div className="flex gap-6">
            <a href="#about" className="text-gray-600 hover:text-gray-900 font-medium">About</a>
            <a href="#projects" className="text-gray-600 hover:text-gray-900 font-medium">Projects</a>
            <a href="#contact" className="text-gray-600 hover:text-gray-900 font-medium">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-20 text-center">
        <div className="mb-8">
          <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-5xl font-bold">
            {/* Replace with your initials or photo */}
            YN
          </div>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold mb-4 text-gray-900">
          Hi, I'm <span className="text-blue-600">Ali Mubarak</span> 👋
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Frontend Developer building modern web applications with <span className="font-semibold text-blue-600">React</span>, <span className="font-semibold text-blue-600">TypeScript</span>, and <span className="font-semibold text-blue-600">Tailwind CSS</span>
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <a 
            href="#projects"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition shadow-lg"
          >
            View My Work
          </a>
          <a 
            href="mailto:your.email@example.com"
            className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
          >
            Get In Touch
          </a>
        </div>

        {/* Social Links */}
        <div className="flex gap-6 justify-center mt-8">
          <a 
            href="https://github.com/yourusername" 
            target="_blank"
            className="text-gray-600 hover:text-gray-900 transition text-2xl"
            title="GitHub"
          >
            💻
          </a>
          <a 
            href="https://linkedin.com/in/yourprofile" 
            target="_blank"
            className="text-gray-600 hover:text-gray-900 transition text-2xl"
            title="LinkedIn"
          >
            💼
          </a>
          <a 
            href="mailto:your.email@example.com"
            className="text-gray-600 hover:text-gray-900 transition text-2xl"
            title="Email"
          >
            ✉️
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
            About Me
          </h2>
          
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
             I love being a frontend developer and making web apps that are clean and easy to use. I like solving problems and making ideas come to life with code.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Right now, I'm working on getting really good at modern web technologies and making things that help people in the real world.
            </p>
          </div>

          {/* Skills */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-center mb-8 text-gray-900">Tech Stack</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <SkillCard name="React" icon="⚛️" />
              <SkillCard name="TypeScript" icon="📘" />
              <SkillCard name="Tailwind CSS" icon="🎨" />
              <SkillCard name="Zustand" icon="🐻" />
              <SkillCard name="REST APIs" icon="🔌" />
              <SkillCard name="Git & GitHub" icon="📦" />
              <SkillCard name="Responsive Design" icon="📱" />
              <SkillCard name="Vite" icon="⚡" />
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">
            Featured Project
          </h2>
          <p className="text-center text-gray-600 mb-12">
            Check out my latest work
          </p>

          {/* Weather App Project Card */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition">
              
              {/* Project Image */}
              <div className="relative h-80 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                <div className="text-white text-center p-8">
                  <div className="text-8xl mb-4">🌤️</div>
                  <h3 className="text-3xl font-bold">Weather Dashboard</h3>
                </div>
              </div>

              {/* Project Details */}
              <div className="p-8">
                <h3 className="text-3xl font-bold mb-4 text-gray-900">
                  Weather Dashboard
                </h3>
                
                <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                  A comprehensive weather application featuring real-time weather data, 5-day forecasts, 
                  and interactive maps with multiple weather layers. Includes geolocation support, 
                  search history, and temperature unit conversion.
                </p>

                {/* Tech Stack Tags */}
                <div className="mb-6">
                  <p className="text-sm font-semibold text-gray-600 mb-3">Built with:</p>
                  <div className="flex flex-wrap gap-2">
                    <TechBadge name="React" />
                    <TechBadge name="TypeScript" />
                    <TechBadge name="Zustand" />
                    <TechBadge name="Tailwind CSS" />
                    <TechBadge name="Leaflet Maps" />
                    <TechBadge name="OpenWeather API" />
                    <TechBadge name="Axios" />
                    <TechBadge name="Vite" />
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <p className="text-sm font-semibold text-gray-600 mb-3">Key Features:</p>
                  <ul className="grid md:grid-cols-2 gap-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      Real-time weather data
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      5-day forecasts
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      Interactive maps
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      Geolocation support
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      Search history
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-green-500">✓</span>
                      Responsive design
                    </li>
                  </ul>
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  <a 
                    href="https://weather-app-bice-omega-21.vercel.app/" 
                    target="_blank"
                    className="flex-1 bg-blue-600 text-white text-center px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                  >
                    🚀 Live Demo
                  </a>
                  <a 
                    href="https://github.com/aliraza732-hub/weather-app" 
                    target="_blank"
                    className="flex-1 border-2 border-gray-300 text-gray-700 text-center px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition"
                  >
                    💻 View Code
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* More Projects Coming Soon */}
          <div className="text-center mt-12">
            <p className="text-gray-500 italic">More projects coming soon...</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4 text-gray-900">
            Let's Work Together
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            I'm currently open to frontend developer opportunities. Let's connect!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="mailto:alirazamehar732@gmail.com"
              className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition shadow-lg inline-flex items-center justify-center gap-2"
            >
              ✉️ Send me an email
            </a>
            <a 
              href="https://linkedin.com/in/Ali32"
              target="_blank"
              className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition inline-flex items-center justify-center gap-2"
            >
              💼 Connect on LinkedIn
            </a>
          </div>

          {/* Additional Info */}
          <div className="mt-12 text-gray-600">
            <p className="mb-2">📍 Based in Kasur/Pakistan</p>
            <p>📧 alirazamehar732@gmail.com</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="mb-4">© 2024 Your Name. All rights reserved.</p>
          <div className="flex gap-6 justify-center">
            <a href="https://github.com/aliraza732-hub" className="hover:text-blue-400 transition">GitHub</a>
            <a href="https://linkedin.com/in/Ali32" className="hover:text-blue-400 transition">LinkedIn</a>
            <a href="mailto:alirazamehar732@gmail.com" className="hover:text-blue-400 transition">Email</a>
          </div>
        </div>
      </footer>

    </div>
  );
}

// Helper Components
function SkillCard({ name, icon }: { name: string; icon: string }) {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-xl text-center hover:shadow-lg transition border border-gray-200">
      <div className="text-4xl mb-2">{icon}</div>
      <p className="font-semibold text-gray-800">{name}</p>
    </div>
  );
}

function TechBadge({ name }: { name: string }) {
  return (
    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
      {name}
    </span>
  );
}

export default App;