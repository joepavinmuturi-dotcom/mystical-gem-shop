// Sample products. Later these will come from the supabase database.
const products = [
    { id: 1, name: "Sample gold necklace", price: 4500 },
    { id: 2, name: "Sample stone ring", price: 2800 },
    { id: 3, name: "Sample drop earring", price: 1900 },
];

export default function FeaturedProducts() {
    return (
        <section className="px-6 py-16 md:px-16">
            <h2 className="font-display text-4xl">Featured jewelry</h2>

            <ul className="mt-8 grid gap-8 sm:grid-cols-3">
                {products.map((product) => (
                    <li key={product.id} >
                        {/*Photo placeholder*/}
                        <div className="flex aspect-square items-center justify-center border border-gold/30">
                           <div className="h-12 w-12 rotate-45 border border-champagne"/>
                        </div>
                        <h3 className="mt-4 font-display text-2xl">{product.name}</h3>
                        <p className="mt-1 text-gold">KES {product.price.toLocaleString("en-KE")}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
}