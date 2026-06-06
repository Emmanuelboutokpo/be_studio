export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-lowest">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter max-w-container-max mx-auto px-margin-desktop py-20">
        <div className="md:col-span-6">
             <a href="#" className="flex items-center gap-3">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8XV0Esw6Ab9KkjDtFji7S1GMgkcruyjlnkGgth97Bic4lk7cOdYHlOS8qMuVFda34eaxGj7hh2-Ar4R5Rti7BdHwj1aXiwWcbAmokyyrvPBCK7LuqNU-HIG9MVFhNPqKbYFS-2OX4OMV_hP45E69qgXybnAQ57OOnmV7AiBuNlV3JTtEQ53Ano_HQnJsfWARMuVoKxK5fUAf9fyBBJePvrhHnu4PYpaSW891z8b3x7RCxRN_hHrH3-9Oo4Kii6CSZb28u9tsylHU"
              alt="Be.Media HOUSE Logo"
              className="h-8 w-32
               rounded-full object-cover"
            />
          </a>
          <p className="font-body-md text-secondary max-w-sm my-8">
            Propulser les récits créatifs à travers le continent africain avec audace et élégance.
          </p>
          <div className="flex gap-8">
            <p className="text-secondary">Suivez-nous sur </p>
            <a
              className="text-secondary hover:text-primary transition-all hover:underline"
              href="https://www.youtube.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              YouTube
            </a>
            <a
              className="text-secondary hover:text-primary transition-all hover:underline"
              href="https://www.tiktok.com/@bemediahouse"
              target="_blank"
              rel="noopener noreferrer"
            >
              TikTok
            </a>
          </div>
        </div>

        <div className="md:col-span-3">
          <h4 className="font-label-md text-label-md uppercase text-on-background mb-6">
            Navigation
          </h4>
          <ul className="space-y-3">
            <li>
              <a className="text-secondary hover:text-primary transition-all font-body-md" href="#">
                Accueil
              </a>
            </li>
            <li>
              <a className="text-secondary hover:text-primary transition-all font-body-md" href="#services">
                Services
              </a>
            </li>
            <li>
              <a className="text-secondary hover:text-primary transition-all font-body-md" href="#gallery">
                Galerie
              </a>
            </li>
            <li>
              <a className="text-secondary hover:text-primary transition-all font-body-md" href="#about">
                À propos
              </a>
            </li>
            <li>
              <a className="text-secondary hover:text-primary transition-all font-body-md" href="#contact">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h4 className="font-label-md text-label-md uppercase text-on-background mb-6">
            Contact
          </h4>
          <div className="space-y-4 text-body-md text-secondary">
            <p>contact@bemediahouse.com</p>
            <p>Pour demandes de projet et collaboration</p>
            <a
              href="#contact"
              className="inline-flex rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
            >
              Nous contacter
            </a>
            
          </div>
        </div>
      </div>
    </footer>
  );
}
