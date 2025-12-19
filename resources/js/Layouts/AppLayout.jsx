import React from 'react';

export default function AppLayout({children}) {
    return (
        <div>
            <header className="bg-gradient-to-r from-amber-800 to-yellow-700 text-white shadow-md">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <h1 className="text-2xl font-bold tracking-tight">
                            <span className="text-yellow-300">Gold</span>
                            Calculator
                        </h1>
                    </div>
                    <div className="hidden md:block">
                        <p className="text-amber-200 text-sm">
                            Calculate gold value based on purity & charges
                        </p>
                    </div>
                </div>
            </header>
            <div className="w-full max-w-5xl mx-auto transition-all duration-300 hover:shadow-lg">
                <div className="relative">
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 rounded-t-lg"></div>
                    <div className="bg-white rounded-lg shadow-md overflow-hidden p-6 pt-8 border border-amber-100">
                        <h1 className="text-2xl font-bold text-center text-amber-900 mb-6">
                            Gold Calculator
                        </h1>
                        {children}
                    </div>
                </div>
            </div>
            <footer className="bg-gray-900 text-amber-100 py-4 text-center text-sm">
                <div className="container mx-auto px-4">
                   
                    <p className="mt-2 text-amber-300/70">
                        © {new Date().getFullYear()} CaptionSolutions
                    </p>
                </div>
            </footer>
        </div>
    );
}
