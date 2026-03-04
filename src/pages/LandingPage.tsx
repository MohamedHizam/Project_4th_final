import React from 'react';
import { ArrowRightIcon, ChevronDownIcon } from 'lucide-react';
import { Footer } from '../components/shared/Footer';
interface LandingPageProps {
  onStartPrediction: () => void;
}
export function LandingPage({ onStartPrediction }: LandingPageProps) {
  return (
    <div className="min-h-screen w-full bg-white flex flex-col">
      {/* Minimal Top Bar */}
      <nav className="w-full bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-blue-500 rounded-lg flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5">

                  <path d="M9 12l2 2 4-4" />
                  <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="font-semibold text-gray-900 text-sm">
                EmployAbility AI
              </span>
            </div>
            <button
              onClick={onStartPrediction}
              className="px-4 py-1.5 bg-blue-500 text-white text-sm font-medium rounded-full hover:bg-blue-600 transition-colors">

              Start Assessment
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section - Split Layout */}
      <section className="flex-1 w-full bg-gradient-to-br from-blue-50/60 via-white to-blue-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Text Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-full mb-8">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span className="text-sm text-blue-600 font-medium">
                  XGBoost + Fuzzy Logic Engine
                </span>
              </div>

              <h1 className="text-4xl lg:text-5xl xl:text-[3.4rem] font-bold text-gray-900 leading-[1.15] mb-6">
                Employment Readiness{' '}
                <span className="text-blue-500">Prediction System</span>
              </h1>

              <p className="text-base lg:text-lg text-gray-500 mb-10 max-w-lg leading-relaxed">
                A research-backed AI system that evaluates graduate
                employability using academic performance, technical skills, and
                professional development indicators.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={onStartPrediction}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 transition-colors">

                  Start Assessment
                  <ArrowRightIcon className="w-4 h-4" />
                </button>
                <button className="inline-flex items-center gap-2 px-6 py-3 border border-gray-200 text-gray-600 font-medium rounded-lg hover:bg-gray-50 transition-colors">
                  Learn More
                  <ChevronDownIcon className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right: Illustration */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative w-full max-w-md">
                {/* Main illustration container */}
                <div className="relative bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-3xl p-8 aspect-square flex items-center justify-center">
                  {/* Laptop */}
                  <div className="relative">
                    <div className="w-48 h-32 bg-slate-700 rounded-t-lg border-4 border-slate-800 flex items-end justify-center overflow-hidden">
                      {/* Screen content - chart bars */}
                      <div className="flex items-end gap-2 pb-3 px-4">
                        <div className="w-5 h-8 bg-blue-400 rounded-t"></div>
                        <div className="w-5 h-14 bg-blue-500 rounded-t"></div>
                        <div className="w-5 h-10 bg-blue-400 rounded-t"></div>
                        <div className="w-5 h-16 bg-green-400 rounded-t"></div>
                        <div className="w-5 h-12 bg-blue-500 rounded-t"></div>
                      </div>
                    </div>
                    <div className="w-56 h-3 bg-slate-600 rounded-b-lg -mx-4"></div>
                    <div className="w-32 h-1.5 bg-slate-400 rounded-b mx-auto mt-0.5"></div>
                  </div>

                  {/* Person */}
                  <div className="absolute top-12 right-12">
                    <div className="w-14 h-14 bg-amber-200 rounded-full border-3 border-amber-300 flex items-center justify-center">
                      <div className="flex gap-1.5 mt-1">
                        <div className="w-1.5 h-1.5 bg-gray-700 rounded-full"></div>
                        <div className="w-1.5 h-1.5 bg-gray-700 rounded-full"></div>
                      </div>
                    </div>
                    <div className="w-16 h-10 bg-blue-500 rounded-t-xl -mx-1 mt-1"></div>
                  </div>

                  {/* Floating cards */}
                  <div className="absolute top-6 left-4 bg-white rounded-xl shadow-sm border border-gray-100 px-3 py-2 flex items-center gap-2">
                    <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center">
                      <svg
                        className="w-3 h-3 text-blue-500"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5">

                        <path d="M9 12l2 2 4-4" />
                      </svg>
                    </div>
                    <div className="flex flex-col">
                      <div className="w-12 h-1.5 bg-gray-200 rounded"></div>
                      <div className="w-8 h-1.5 bg-gray-100 rounded mt-1"></div>
                    </div>
                  </div>

                  <div className="absolute top-8 right-4 bg-white rounded-xl shadow-sm border border-gray-100 px-3 py-2 flex items-center gap-2">
                    <div className="w-6 h-6 bg-green-100 rounded flex items-center justify-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    </div>
                    <div className="flex flex-col">
                      <div className="w-10 h-1.5 bg-gray-200 rounded"></div>
                      <div className="w-14 h-1.5 bg-gray-100 rounded mt-1"></div>
                    </div>
                  </div>

                  <div className="absolute bottom-12 left-2 bg-white rounded-xl shadow-sm border border-gray-100 px-3 py-2 flex items-center gap-2">
                    <div className="w-6 h-6 bg-purple-100 rounded flex items-center justify-center">
                      <div className="w-3 h-3 bg-purple-400 rounded-sm"></div>
                    </div>
                    <div className="flex flex-col">
                      <div className="w-14 h-1.5 bg-gray-200 rounded"></div>
                      <div className="w-10 h-1.5 bg-gray-100 rounded mt-1"></div>
                    </div>
                  </div>

                  <div className="absolute bottom-8 right-6 bg-white rounded-xl shadow-sm border border-gray-100 px-3 py-2 flex items-center gap-2">
                    <div className="w-6 h-6 bg-orange-100 rounded flex items-center justify-center">
                      <div className="w-3 h-1.5 bg-orange-400 rounded"></div>
                    </div>
                    <div className="flex flex-col">
                      <div className="w-12 h-1.5 bg-gray-200 rounded"></div>
                      <div className="w-8 h-1.5 bg-gray-100 rounded mt-1"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-16 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to discover your career readiness?
          </h2>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
            Join thousands of students and professionals using data-driven
            insights to navigate the modern job market with confidence.
          </p>
          <button
            onClick={onStartPrediction}
            className="px-6 py-3 bg-white text-gray-900 font-medium rounded-lg hover:bg-gray-100 transition-colors">

            Get Your Score Now
          </button>
        </div>
      </section>

      <Footer variant="landing" />
    </div>);

}