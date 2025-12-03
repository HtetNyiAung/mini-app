import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth, laravelVersion, phpVersion }) {
    return (
        <>
            <Head title="Welcome to Our Store" />
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen">
                <div className="relative flex min-h-screen flex-col items-center justify-center">
                    <div className="relative w-full max-w-7xl px-6">
                        {/* Header */}
                        <header className="flex items-center justify-between py-8">
                            <div className="flex items-center space-x-2">
                                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-lg">S</span>
                                </div>
                                <span className="text-2xl font-bold text-gray-900">Mini Shop</span>
                            </div>
                            <nav className="flex items-center space-x-6">
                                {auth.user ? (
                                    <Link
                                        href={route('dashboard')}
                                        className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                                    >
                                        Dashboard
                                    </Link>
                                ) : (
                                    <div className="flex items-center space-x-4">
                                        <Link
                                            href={route('login')}
                                            className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
                                        >
                                            Log in
                                        </Link>
                                        <Link
                                            href={route('register')}
                                            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                                        >
                                            Get Started
                                        </Link>
                                    </div>
                                )}
                            </nav>
                        </header>

                        {/* Hero Section */}
                        <main className="py-16">
                            <div className="text-center max-w-4xl mx-auto">
                                <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                                    Welcome to Our
                                    <span className="text-blue-600"> Online Store</span>
                                </h1>
                                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                                    Discover amazing products at great prices.
                                    Shop with confidence and enjoy fast delivery right to your doorstep.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                                    {auth.user ? (
                                        <Link
                                            href={route('dashboard')}
                                            className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors"
                                        >
                                            Go to Dashboard
                                        </Link>
                                    ) : (
                                        <>
                                            <Link
                                                href={route('register')}
                                                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors"
                                            >
                                                Start Shopping
                                            </Link>
                                            <Link
                                                href={route('login')}
                                                className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-semibold text-lg hover:border-blue-600 hover:text-blue-600 transition-colors"
                                            >
                                                Sign In
                                            </Link>
                                        </>
                                    )}
                                </div>
                            </div>
                        </main>

                        {/* Features Section */}
                        <div className="grid md:grid-cols-3 gap-8 py-16">
                            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl">🚚</span>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                                    Fast Delivery
                                </h3>
                                <p className="text-gray-600">
                                    Get your orders delivered quickly with our reliable shipping partners.
                                </p>
                            </div>

                            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl">🔒</span>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                                    Secure Payments
                                </h3>
                                <p className="text-gray-600">
                                    Shop with confidence using our secure payment processing system.
                                </p>
                            </div>

                            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl">⭐</span>
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                                    Quality Products
                                </h3>
                                <p className="text-gray-600">
                                    Carefully curated selection of high-quality products you'll love.
                                </p>
                            </div>
                        </div>

                        {/* Categories Preview */}
                        <div className="py-16 text-center">
                            <h2 className="text-3xl font-bold text-gray-900 mb-12">
                                Popular Categories
                            </h2>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                {['Electronics', 'Fashion', 'Home & Garden', 'Sports'].map((category, index) => (
                                    <div key={category} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow cursor-pointer">
                                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                                            <span className="text-xl">{['📱', '👕', '🏠', '⚽'][index]}</span>
                                        </div>
                                        <h3 className="font-semibold text-gray-900">{category}</h3>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* CTA Section */}
                        <div className="bg-blue-600 rounded-2xl p-12 text-center text-white mb-16">
                            <h2 className="text-3xl font-bold mb-4">
                                Ready to Start Shopping?
                            </h2>
                            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
                                Join thousands of satisfied customers who trust us for their shopping needs.
                            </p>
                            {!auth.user && (
                                <Link
                                    href={route('register')}
                                    className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors inline-block"
                                >
                                    Create Your Account
                                </Link>
                            )}
                        </div>
                    </div>

                    {/* Footer */}
                    <footer className="w-full border-t border-gray-200 py-8">
                        <div className="max-w-7xl mx-auto px-6 text-center">
                            <div className="flex flex-col md:flex-row justify-between items-center">
                                <div className="flex items-center space-x-2 mb-4 md:mb-0">
                                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                                        <span className="text-white font-bold text-sm">S</span>
                                    </div>
                                    <span className="text-lg font-bold text-gray-900">Mini Shop</span>
                                </div>
                                <div className="text-gray-600">
                                    © 2024 Mini Shop. All rights reserved.
                                </div>
                                <div className="text-sm text-gray-500 mt-4 md:mt-0">
                                    Built with Laravel {laravelVersion} & PHP {phpVersion}
                                </div>
                            </div>
                        </div>
                    </footer>
                </div>
            </div>
        </>
    );
}
