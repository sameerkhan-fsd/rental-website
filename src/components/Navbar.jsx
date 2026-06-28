import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";

function Navbar({ isLoggedIn, onLogout }) {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        onLogout();
        navigate("/");
    };

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex items-center justify-between h-20">

                    {/* Logo */}
                    <Link
                        to="/"
                        className="text-3xl font-bold text-slate-900"
                    >
                        Home<span className="text-amber-500">Finder</span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">

                        <Link
                            to="/"
                            className="text-slate-700 hover:text-amber-500 transition"
                        >
                            Home
                        </Link>

                        <Link
                            to="/home"
                            className="text-slate-700 hover:text-amber-500 transition"
                        >
                            Explore
                        </Link>

                        <Link
                            to="/amenities"
                            className="text-slate-700 hover:text-amber-500 transition"
                        >
                            Amenities
                        </Link>

                        <Link
                            to="/properties"
                            className="text-slate-700 hover:text-amber-500 transition"
                        >
                            Properties
                        </Link>

                        <Link
                            to="/booking-status"
                            className="text-slate-700 hover:text-amber-500 transition"
                        >
                            Booking Status
                        </Link>

                        {isLoggedIn ? (
                            <button
                                onClick={handleLogout}
                                className="bg-slate-900 text-white px-5 py-2 rounded-lg hover:bg-slate-800 transition"
                            >
                                Logout
                            </button>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="text-slate-700 hover:text-amber-500 transition"
                                >
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    className="bg-amber-500 text-white px-5 py-2 rounded-lg hover:bg-amber-600 transition"
                                >
                                    Register
                                </Link>
                            </>
                        )}

                        <button className="hidden md:inline-block bg-slate-900 text-white px-5 py-2 rounded-lg hover:bg-slate-800 transition">
                            Explore Now
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-3xl"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <HiX /> : <HiMenu />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden bg-white border-t">

                        <div className="flex flex-col py-4">

                            <Link
                                to="/"
                                className="px-4 py-3 hover:bg-slate-100"
                                onClick={() => setIsOpen(false)}
                            >
                                Home
                            </Link>

                            <Link
                                to="/home"
                                className="px-4 py-3 hover:bg-slate-100"
                                onClick={() => setIsOpen(false)}
                            >
                                Explore
                            </Link>

                            <Link
                                to="/amenities"
                                className="px-4 py-3 hover:bg-slate-100"
                                onClick={() => setIsOpen(false)}
                            >
                                Amenities
                            </Link>

                            <Link
                                to="/properties"
                                className="px-4 py-3 hover:bg-slate-100"
                                onClick={() => setIsOpen(false)}
                            >
                                Properties
                            </Link>

                            <Link
                                to="/booking-status"
                                className="px-4 py-3 hover:bg-slate-100"
                                onClick={() => setIsOpen(false)}
                            >
                                Booking Status
                            </Link>

                            {isLoggedIn ? (
                                <button
                                    onClick={() => {
                                        handleLogout();
                                        setIsOpen(false);
                                    }}
                                    className="px-4 py-3 text-left hover:bg-slate-100"
                                >
                                    Logout
                                </button>
                            ) : (
                                <>
                                    <Link
                                        to="/login"
                                        className="px-4 py-3 hover:bg-slate-100"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        Login
                                    </Link>

                                    <Link
                                        to="/register"
                                        className="px-4 py-3 hover:bg-slate-100"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        Register
                                    </Link>
                                </>
                            )}

                            <div className="px-4 mt-4">
                                <button className="w-full bg-amber-500 text-white py-3 rounded-lg">
                                    Explore Now
                                </button>
                            </div>

                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}

export default Navbar;