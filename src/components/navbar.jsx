import { Link } from "react-router-dom";

export default function Navbar() { 
    return (
        <nav className="bg-white shadow-md  w-full z-50 ">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-16">

                    <div className="text-2xl font-bold text-blue-600">
                        <Link to="/">MyLogo</Link>
                    </div>

                    <div className="hidden md:flex space-x-6"> 
                        <Link to="/" className="text-gray-700 hover:text-blue-600">
                            Rapport
                        </Link>
                        <Link to="/products" className="text-gray-700 hover:text-blue-600">
                            Product List
                        </Link>
                        <Link to="/addProduct" className="text-gray-700 hover:text-blue-600">
                            Add Product
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
