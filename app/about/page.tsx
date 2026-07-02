export default function AboutPage() {
    return (
        <main>
            {/* hero section  */}

            <section className="bg-yellow-50 py-20 ">

                <div className="max-w-7xl mx-auto px-6 lg:px-10">

                    <div className="text-center">

                        <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
                            About us
                        </h1>

                        <p className="mt-5 text-gray-600 text-lg max-w-2xl mx-auto">
                            Serving delicious food with passion , fresh ingredients and unforgettable dining experinece.
                        </p>

                    </div>

                </div>

            </section>

            {/* Our story  */}

            <section>

                <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-14 text-center">

                    <div>
                        <img src="./images/restaurant.webp" alt="Restaurant" className="rounded-3xl shadow-xl h-100 w-full" />
                    </div>

                    <div>
                        <span className="text-yellow-500 font-semibold uppercase tracking-wider">
                            Our story
                        </span>

                        <h2>
                            A Place Where Great Food Meet Great People.
                        </h2>
                        <p className="mt-6 text-gray-600 leading-8">
                            At Foodie, we believe that every meal should be memorable.
                            Since our journey began, we have been dedicated to preparing
                            delicious dishes using fresh ingredients and authentic recipes.
                        </p>

                        <p className="mt-5 text-gray-600 leading-8">
                            Our talented chefs combine creativity with quality to serve
                            meals that bring families and friends together. Whether it's
                            a quick lunch or a special dinner, we make every visit
                            unforgettable.
                        </p>

                        <button className="mt-8 bg-yellow-500 hover:bg-yellow-600 transition text-white px-8 py-3 rounded-full font-semibold">
                            Explore Menu
                        </button>
                    </div>

                </div>



            </section>

        </main>
    )
}