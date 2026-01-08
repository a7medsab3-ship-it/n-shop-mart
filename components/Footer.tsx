import Link from 'next/link';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaCcVisa, FaCcMastercard, FaPaypal } from 'react-icons/fa';
import { SiAmericanexpress } from 'react-icons/si';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
            <div className="container-custom">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {/* Brand Info */}
                    <div>
                        <Link href="/" className="text-2xl font-bold text-white flex items-center gap-2 mb-4">
                            <span className="bg-primary text-white p-1 rounded-lg">N</span> Shop Mart
                        </Link>
                        <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                            Premium shopping experience tailored for you. Discover top brands, curated collections, and exclusive deals.
                        </p>
                        <div className="flex gap-4">
                            {[FaFacebook, FaTwitter, FaInstagram, FaLinkedin].map((Icon, idx) => (
                                <a key={idx} href="#" className="text-gray-400 hover:text-primary transition-colors">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            {['Home', 'Products', 'Categories', 'Brands'].map(link => (
                                <li key={link}>
                                    <Link href={link === 'Home' ? '/' : `/${link.toLowerCase()}`} className="hover:text-primary transition-colors">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Customer Service</h3>
                        <ul className="space-y-2 text-sm">
                            {['My Account', 'Orders', 'Wishlist', 'Support'].map(link => (
                                <li key={link}>
                                    <Link href="#" className="hover:text-primary transition-colors">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter or Contact */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Stay Updated</h3>
                        <p className="text-gray-400 text-sm mb-4">Subscribe to get the latest updates and offers.</p>
                        <form className="flex flex-col gap-2">
                            <input
                                suppressHydrationWarning
                                type="email"
                                placeholder="Enter your email"
                                className="bg-gray-800 border-none text-white px-4 py-2 rounded-lg focus:ring-1 focus:ring-primary outline-none text-sm"
                            />
                            <button
                                suppressHydrationWarning
                                type="submit"
                                className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-500">© 2024 N Shop Mart. All rights reserved.</p>
                    <div className="flex gap-4 text-gray-400">
                        <FaCcVisa size={28} />
                        <FaCcMastercard size={28} />
                        <SiAmericanexpress size={26} />
                        <FaPaypal size={28} />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
