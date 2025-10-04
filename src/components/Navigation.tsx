export default function Navigation() {
    const menu = [
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
        { name: "Profile", href: "/profile" },
        { name: "Gallery", href: "/gallery" },
        { name: "Contact", href: "/contact-us" },
    ];


    return (
        <nav className="shadow sticky top-0 z-50 bg-red-400">
            <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
                <div className="flex items-center gap-2">
                </div>
                <ul className="hidden md:flex gap-6 text-gray-700">
                    {menu.map((item) => (
                        <li className="text-black" key={item.name}>
                            <a
                                href={item.href}
                                className="text-white hover:text-indigo-600 transition-colors duration-200"
                            >
                                {item.name}
                            </a>
                        </li>
                    ))}
                </ul>
                <button className="md:hidden p-2 rounded hover:bg-gray-100 focus:outline-none">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="w-6 h-6"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M3.75 5.25h16.5M3.75 12h16.5m-16.5 6.75h16.5"
                        />
                    </svg>
                </button>
            </div>
        </nav>
    );
}