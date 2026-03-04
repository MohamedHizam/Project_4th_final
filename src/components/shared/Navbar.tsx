import React, { useState } from 'react';
import { MenuIcon, XIcon } from 'lucide-react';
interface NavbarProps {
  variant: 'landing' | 'assessment';
  onStartPrediction?: () => void;
}
export function Navbar({ variant, onStartPrediction }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  if (variant === 'landing') {
    return (
      <nav className="w-full bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2">

                  <path d="M9 12l2 2 4-4" />
                  <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="font-semibold text-gray-900">
                EmployAbility AI
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a
                href="#"
                className="text-sm text-gray-600 hover:text-gray-900 transition-colors">

                About
              </a>
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={onStartPrediction}
                className="px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-full hover:bg-blue-600 transition-colors">

                Start Prediction
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu">

              {mobileMenuOpen ?
              <XIcon className="w-6 h-6 text-gray-600" /> :

              <MenuIcon className="w-6 h-6 text-gray-600" />
              }
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen &&
          <div className="md:hidden py-4 border-t border-gray-100">
              <div className="flex flex-col gap-4">
                <a
                href="#"
                className="text-sm text-gray-600 hover:text-gray-900">

                  About
                </a>
                <hr className="border-gray-100" />
                <button
                onClick={onStartPrediction}
                className="px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-full hover:bg-blue-600 transition-colors w-fit">

                  Start Prediction
                </button>
              </div>
            </div>
          }
        </div>
      </nav>);

  }
  // Assessment variant
  return (
    <nav className="w-full bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg
                className="w-5 h-5 text-blue-500"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2">

                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M9 9h6M9 13h6M9 17h4" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-gray-900 text-sm">
                Employability AI
              </span>
              <span className="text-[10px] text-blue-500 font-medium tracking-wide">
                PREDICTION ENGINE
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a
              href="#"
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors">

              Dashboard
            </a>
            <a
              href="#"
              className="text-sm text-blue-500 border-b-2 border-blue-500 pb-0.5">

              Assessment
            </a>
            <a
              href="#"
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors">

              History
            </a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              System Ready
            </div>
            <div className="w-8 h-8 bg-gray-200 rounded-full border-2 border-gray-300"></div>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu">

            {mobileMenuOpen ?
            <XIcon className="w-6 h-6 text-gray-600" /> :

            <MenuIcon className="w-6 h-6 text-gray-600" />
            }
          </button>
        </div>

        {mobileMenuOpen &&
        <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col gap-4">
              <a href="#" className="text-sm text-gray-600 hover:text-gray-900">
                Dashboard
              </a>
              <a href="#" className="text-sm text-blue-500 font-medium">
                Assessment
              </a>
              <a href="#" className="text-sm text-gray-600 hover:text-gray-900">
                History
              </a>
            </div>
          </div>
        }
      </div>
    </nav>);

}