import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (

    <section className="max-w-7xl mx-auto px-6 py-16">

      <div className="flex flex-col md:flex-row items-center gap-10">

        <div className="flex-1">

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Fresh & Delicious Food
          </h1>

          <p>
            Enjoy the best meals made with fresh ingredients and
            served with love.
          </p>


          <br />

          <Link href="/menu" className="bg-yellow-600 text-white px-6 py-3 rounded-lg mt-10 hover:bg-yellow-700 transition">
            Explore Menu
          </Link>

        </div>

        <div className="flex-1">

          <Image

            src="/images/food.jpg"
            alt="Restaurant"
            width={600}
            height={500}
            className="rounded-xl w-full"
          />

        </div>

      </div>

    </section>


  )
}