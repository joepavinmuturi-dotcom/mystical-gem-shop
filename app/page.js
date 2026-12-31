import FeaturedProducts  from "./FeaturedProducts";

const categories = ["Necklaces", "Rings", "Earrings", "Bracelets", "Watches", "Anklets"];

export default function Home() {
    return (
        <>
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-gold/30 px-6 py-5 md:px-16">
            <a href="#" className="font-display text-2xl text-champagne">Mystical Gem Shop</a>
            <nav classsName-="flex gap-6 text-sm">
                <a href="#collections" className="hover:text-gold">Collections</a>
                <a href="#contact" className="hover:text-gold">Contact</a>
            </nav>
          </header>
          
          <main>
            <section className="grid item-center gap-12 px-6  py-16 md:grid-cols-2 md:px-16 md:py-24">
                <div>
                    <h1 className="font-display text-5xl leading-tight md:text-7xl">Where beauty meets elegance</h1>
                    <p className="mt-6 max-w-md text-lg text-ivory/70">
                        Jewelry chosen to be worn, gifted and remembered.
                    </p>
                    <a href="#collections" className="mt-8 inline-block bg-gold px-8 py-3 text-night hover:bg-champagne">
                        View collections
                    </a>
                </div>

                {/* Arched display window. A product photo will go here later*/}
                <div aria-hidden="true" className="mx-auto flex h-96 w-full max-w-xs items-center justify-center rounded-t-full border border-gold p-3">
                    <div className="flex h-full w-full items-center justify-center rounded-t-full border border-gold/40">
                        <div className="h-24 w-24 rotate-45 border-2 border-champagne p-4">
                            <div className="h-full w-full bg-gold"/>
                        </div>
                    </div>
                </div>
            </section>

            <FeaturedProducts/>

            <section id="collections" className="px-6 py-16 md:px-16">
                <h2 className="font-display text-4xl">Collections</h2>
                <ul className="mt-8 grid border-t-border-gold/30 sm:grid-cols-2 sm:gap-x-12">
                  {categories.map((name) => (
                    <li key={name} className="border-b border-gold/30 py-5 font-display text-3x1 text-champagne">
                        {name}
                    </li>
                  ))}
                </ul>
            </section>
          </main>

          <footer id="contact" className="border-t border-gold/30 px-6 py-10 text-sm text-ivory/60 md:px-16">
            <p>Questions? Email joepavinmut@gmail.com</p>
            <p className="mt-2">&copy; Mystical Gem Shop</p>
          </footer>
        </>
    );
}