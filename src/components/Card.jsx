import React from 'react'

export default function Card() {
    return (
        <div className="w-full bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
            <a href="/">
                <img className="p-8 rounded-t-lg" src="data:image/jpeg;base64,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" alt="product_image1" />
            </a>
            <div className="px-5 pb-5">
                <a href="/">
                    <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
                        Apple Watch Series 7 GPS, Aluminium Case, Starlight Sport
                    </h5>
                </a>
                <div className="flex items-center mt-2.5 mb-5">
                    <svg
                        className="w-4 h-4 text-yellow-300 mr-1"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 22 20"
                    >
                        <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                    </svg>
                    <svg
                        className="w-4 h-4 text-yellow-300 mr-1"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 22 20"
                    >
                        <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                    </svg>
                    <svg
                        className="w-4 h-4 text-yellow-300 mr-1"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 22 20"
                    >
                        <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                    </svg>
                    <svg
                        className="w-4 h-4 text-yellow-300 mr-1"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 22 20"
                    >
                        <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                    </svg>
                    <svg
                        className="w-4 h-4 text-gray-200 dark:text-gray-600"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 22 20"
                    >
                        <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                    </svg>
                    <span className="bg-blue-100 text-blue-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded dark:bg-blue-200 dark:text-blue-800 ml-3">
                        4.0
                    </span>
                </div>
                <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">$599</span>
                    <a
                        href="/"
                        className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                    >
                        Add to cart
                    </a>
                </div>
            </div>
        </div>
    );
}
