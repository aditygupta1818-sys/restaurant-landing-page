"use client";

import { useState } from "react";

interface MenuItems {
    id: number;
    name: string;
    price: number;
    description: string;
    category: string;
}

export default function Menu() {

    const menuItem: MenuItems[] = [
        { id: 1, name: "Cheese Burger", price: 199, description: "Juicy burger with fresh cheese and veggies.", category: "Burger" },
        { id: 2, name: "Veg Burger", price: 149, description: "Fresh veg patty with crispy lettuce.", category: "Burger" },
        { id: 3, name: "Chicken Burger", price: 249, description: "Grilled chicken with spicy mayo.", category: "Burger" },
        { id: 4, name: "Double Cheese Burger", price: 299, description: "Extra cheese loaded burger.", category: "Burger" },
        { id: 5, name: "BBQ Burger", price: 279, description: "Smoky BBQ sauce burger.", category: "Burger" },

        { id: 6, name: "Margherita Pizza", price: 299, description: "Classic pizza topped with mozzarella.", category: "Pizza" },
        { id: 7, name: "Pepperoni Pizza", price: 399, description: "Loaded pepperoni with cheese.", category: "Pizza" },
        { id: 8, name: "Farmhouse Pizza", price: 349, description: "Veggies overloaded pizza.", category: "Pizza" },
        { id: 9, name: "Cheese Burst Pizza", price: 429, description: "Cheesy filled crust pizza.", category: "Pizza" },
        { id: 10, name: "Veg Supreme Pizza", price: 379, description: "Mixed veg premium pizza.", category: "Pizza" },

        { id: 11, name: "White Sauce Pasta", price: 249, description: "Creamy white sauce pasta.", category: "Pasta" },
        { id: 12, name: "Red Sauce Pasta", price: 229, description: "Tangy tomato pasta.", category: "Pasta" },
        { id: 13, name: "Mix Sauce Pasta", price: 269, description: "White + red sauce combo pasta.", category: "Pasta" },
        { id: 14, name: "Alfredo Pasta", price: 299, description: "Creamy cheesy Alfredo pasta.", category: "Pasta" },
        { id: 15, name: "Chicken Pasta", price: 349, description: "Chicken loaded pasta.", category: "Pasta" },

        { id: 16, name: "French Fries", price: 149, description: "Crispy golden fries.", category: "Snacks" },
        { id: 17, name: "Peri Peri Fries", price: 179, description: "Spicy peri peri fries.", category: "Snacks" },
        { id: 18, name: "Nachos", price: 199, description: "Cheesy nachos with dip.", category: "Snacks" },
        { id: 19, name: "Garlic Bread", price: 129, description: "Buttery garlic bread.", category: "Snacks" },
        { id: 20, name: "Cheese Garlic Bread", price: 159, description: "Cheesy garlic bread slices.", category: "Snacks" },

        { id: 21, name: "Cold Coffee", price: 129, description: "Chilled coffee with cream.", category: "Drinks" },
        { id: 22, name: "Hot Coffee", price: 99, description: "Strong hot coffee.", category: "Drinks" },
        { id: 23, name: "Chocolate Shake", price: 179, description: "Thick chocolate shake.", category: "Drinks" },
        { id: 24, name: "Vanilla Shake", price: 159, description: "Classic vanilla shake.", category: "Drinks" },
        { id: 25, name: "Mango Juice", price: 99, description: "Fresh mango juice.", category: "Drinks" },

        { id: 26, name: "Chocolate Cake", price: 179, description: "Rich chocolate cake.", category: "Dessert" },
        { id: 27, name: "Black Forest Cake", price: 199, description: "Creamy black forest cake.", category: "Dessert" },
        { id: 28, name: "Red Velvet Cake", price: 249, description: "Soft red velvet cake.", category: "Dessert" },
        { id: 29, name: "Brownie", price: 129, description: "Chocolate fudgy brownie.", category: "Dessert" },
        { id: 30, name: "Ice Cream Sundae", price: 149, description: "Ice cream with toppings.", category: "Dessert" },
    ];

    const [category, setCategory] = useState<string>("All");

    const filteredItems =
        category === "All" ? menuItem : menuItem.filter((item) => item.category === category);

    const categories = ["All", "Burger", "Pizza", "Pasta", "Snacks", "Drinks", "Dessert"];

    return (
        <main className="min-h-screen bg-gray-100 py-10 px-6">
            <div className="max-w-6xl mx-auto">

                {/* Title */}
                <h1 className="text-4xl font-bold text-center text-yellow-600 mb-3">
                    Our Menu
                </h1>

                <p className="text-center text-gray-600 mb-8">
                    Explore our delicious dishes made with fresh ingredients
                </p>

                {/* Category Buttons */}
                <div className="flex flex-wrap justify-center gap-3 mb-10">
                    {categories.map((cat) => (
                        <button key={cat} onClick={() => setCategory(cat)}
                            className={`px-4 py-2 rounded-full border transition ${
                                category === cat ? "bg-yellow-600 text-white": "bg-white text-black"
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Menu Grid */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredItems.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white rounded-lg shadow-lg p-5 hover:scale-105 transition duration-300"
                        >
                            <h2 className="text-2xl font-semibold">{item.name}</h2>

                            <p className="text-gray-600 my-3">
                                {item.description}
                            </p>

                            <div className="flex justify-between items-center">
                                <span className="text-yellow-600 font-bold text-lg">
                                    ₹{item.price}
                                </span>

                                <button className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700">
                                    Order
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}