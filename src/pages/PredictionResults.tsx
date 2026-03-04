import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCapIcon,
  BrainIcon,
  LayoutGridIcon,
  ShieldCheckIcon } from
'lucide-react';
interface PredictionResultsProps {
  onNewPrediction: () => void;
}
export function PredictionResults({ onNewPrediction }: PredictionResultsProps) {
  return (
    <div className="min-h-screen w-full bg-white flex flex-col">
      {/* Custom Results Navbar */}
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
                  AI Readiness Index
                </span>
                <span className="text-[10px] text-gray-400 uppercase tracking-wide">
                  PREDICTIVE ANALYTICS V2.4
                </span>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#" className="text-sm text-blue-500 font-medium">
                Overview
              </a>
              <a
                href="#"
                className="text-sm text-gray-600 hover:text-gray-900 transition-colors">

                History
              </a>
            </div>

            <button
              onClick={onNewPrediction}
              className="px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition-colors">

              New Prediction
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-1 py-8 lg:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Result Card */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.5
            }}
            className="bg-gray-50 rounded-2xl p-8 lg:p-10 mb-12">

            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
              <div>
                <span className="inline-flex items-center px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full uppercase tracking-wide mb-4">
                  Assessment Verified
                </span>
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  Highly Employable
                </h1>
                <p className="text-lg text-gray-600 max-w-xl">
                  Based on current market trends and model alignment, your
                  profile shows significant readiness for Senior Technical
                  roles.
                </p>
              </div>

              <div className="flex-shrink-0">
                <div className="bg-white rounded-2xl border border-gray-200 p-6 text-center min-w-[140px]">
                  <div className="text-5xl lg:text-6xl font-bold text-blue-500 mb-2">
                    88
                  </div>
                  <div className="text-xs text-gray-500 uppercase tracking-wide">
                    Aggregate Score
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Core Profile Breakdown - Full Width */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.5,
              delay: 0.2
            }}
            className="mb-12">

            <div className="flex items-start gap-3 mb-6">
              <div className="w-1 h-16 bg-blue-500 rounded-full"></div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Core Profile Breakdown
                </h2>
                <p className="text-sm text-gray-500">
                  Weighted performance across primary assessment categories
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Technical Proficiency */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                    Technical Proficiency
                  </span>
                  <span className="text-lg font-bold text-gray-900">92%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{
                      width: 0
                    }}
                    animate={{
                      width: '92%'
                    }}
                    transition={{
                      duration: 0.8,
                      delay: 0.4
                    }}
                    className="h-full bg-blue-500 rounded-full" />

                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Exceptional performance in algorithmic logic and system design
                  benchmarks.
                </p>
              </div>

              {/* Academic Alignment */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                    Academic Alignment
                  </span>
                  <span className="text-lg font-bold text-gray-900">84%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{
                      width: 0
                    }}
                    animate={{
                      width: '84%'
                    }}
                    transition={{
                      duration: 0.8,
                      delay: 0.5
                    }}
                    className="h-full bg-blue-500 rounded-full" />

                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Strong theoretical foundation matching industry-required
                  degree standards.
                </p>
              </div>

              {/* Soft Skills & Culture */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                    Soft Skills & Culture
                  </span>
                  <span className="text-lg font-bold text-gray-900">76%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{
                      width: 0
                    }}
                    animate={{
                      width: '76%'
                    }}
                    transition={{
                      duration: 0.8,
                      delay: 0.6
                    }}
                    className="h-full bg-blue-500 rounded-full" />

                </div>
                <p className="text-sm text-gray-500 mt-2">
                  Above average leadership potential; minor improvements in
                  collaborative conflict resolution identified.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Recommendations */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.5,
              delay: 0.5
            }}
            className="mb-12">

            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Recommendations
              </h2>
              <p className="text-gray-500">
                Actionable steps to reach the 95th percentile
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl border border-gray-200 p-6 text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <GraduationCapIcon className="w-6 h-6 text-gray-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Algorithmic Depth
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  Focus on LeetCode Medium problems involving Dynamic
                  Programming to solidify your technical core.
                </p>
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                  Priority: High
                </span>
              </div>

              <div className="bg-white rounded-2xl border border-gray-200 p-6 text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <BrainIcon className="w-6 h-6 text-gray-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Strategic Leadership
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  Your soft skills are strong; an Agile Project Management
                  certification would bridge the final gap.
                </p>
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                  Priority: Medium
                </span>
              </div>

              <div className="bg-white rounded-2xl border border-gray-200 p-6 text-center">
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <LayoutGridIcon className="w-6 h-6 text-gray-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Architecture Patterns
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  Explore Micro-Frontend architectures to align with
                  enterprise-level technical requirements.
                </p>
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                  Priority: Optional
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Simple Footer */}
      <footer className="w-full border-t border-gray-100 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <ShieldCheckIcon className="w-4 h-4" />
              <span className="uppercase tracking-wide font-medium">
                Certified Analysis Output
              </span>
            </div>
            <div className="flex items-center gap-6">
              <a
                href="#"
                className="text-sm text-gray-500 hover:text-gray-700 transition-colors">

                Data Privacy
              </a>
              <a
                href="#"
                className="text-sm text-gray-500 hover:text-gray-700 transition-colors">

                Support
              </a>
            </div>
            <p className="text-sm text-gray-400">
              © 2024 AI Predictor. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>);

}