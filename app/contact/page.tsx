"use client"

import { useState } from "react";

export default function ContactPage() {
    const [name, setName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [message, setMessage] = useState<string>("");

    const handleSubmit = (e: any) => {
        e.preventDefault()

        console.log({
            name,
            email,
            message
        })

        alert("Message sent !")

        setName("")
        setEmail("")
        setMessage("")
    }

    return (
        <main className="min-h-screen bg-[url('/images/contactbg.avif')] bg-cover bg-center bg-no-repeat  flex justify-center items-center">
            <div className="w-md bg-white p-8 rounded-lg shadow-lg">

                <h1 className="text-3xl font-bold text-center text-yellow-600 mb-6">
                    Contact Us
                </h1>


                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="text"
                        placeholder="Enter Name"
                        value={name}
                        onChange={(e: any) => setName(e.target.value)}
                        className="w-full border p-3 rounded"
                    />

                    <input
                        type="email"
                        placeholder="Enter Email"
                        value={email}
                        onChange={(e: any) => setEmail(e.target.value)}
                        className="w-full border p-3 rounded"
                    />

                    <textarea
                        placeholder="Enter Message"
                        value={message}
                        onChange={(e: any) => setMessage(e.target.value)}
                        className="w-full border p-3 rounded h-32"
                    />

                    <button
                        type="submit"
                        className="w-full bg-yellow-600 text-white py-3 rounded hover:bg-yellow-700"
                    >
                        Send Message
                    </button>
                </form>
            </div>
        </main>
    );
}