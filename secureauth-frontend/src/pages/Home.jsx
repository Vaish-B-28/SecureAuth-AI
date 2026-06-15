import { Link } from "react-router-dom";
import {
  FaShieldAlt,
  FaVideo,
  FaMicrophone,
  FaBrain,
  FaArrowRight,
} from "react-icons/fa";

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-5 border-b border-slate-800 backdrop-blur-lg sticky top-0 z-50">

        <div>
          <h1 className="text-2xl font-bold text-cyan-400">
            SecureAuth AI
          </h1>

          <p className="text-xs text-slate-400">
            Multi-Modal Media Authentication Framework
          </p>
        </div>

        <div className="hidden md:flex gap-8 font-medium">
          <Link to="/" className="hover:text-cyan-400">
            Home
          </Link>

          <Link to="/video" className="hover:text-cyan-400">
            Video Authenticator
          </Link>

          <Link to="/audio" className="hover:text-cyan-400">
            Audio Authenticator
          </Link>

          <Link to="/about" className="hover:text-cyan-400">
            About
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 py-28 text-center">

        <div className="inline-block mb-6 px-4 py-2 rounded-full border border-cyan-500 bg-cyan-500/10 text-cyan-300 text-sm">
          AI-Powered Media Authentication & Authenticity Verification
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">

          Trust What You See.
          <br />

          <span className="text-cyan-400">
            Verify What You Hear.
          </span>

        </h1>

        <p className="max-w-4xl mx-auto mt-8 text-xl text-slate-300">
          Assess the authenticity and trustworthiness of digital media using
          Face Liveness Analysis, Voice Authenticity Verification,
          Lip Synchronization Assessment and Explainable AI.
        </p>

        <div className="mt-12 flex flex-col md:flex-row justify-center gap-5">

          <Link
            to="/video"
            className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-3"
          >
            Analyze Video
            <FaArrowRight />
          </Link>

          <Link
            to="/audio"
            className="border border-slate-600 hover:border-cyan-500 px-8 py-4 rounded-xl font-semibold"
          >
            Analyze Audio
          </Link>

        </div>
      </section>

      {/* Stats */}
      <section className="px-6 max-w-6xl mx-auto mb-24">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 text-center">
            <h2 className="text-4xl font-bold text-cyan-400">
              92%
            </h2>
            <p className="mt-2 text-slate-300">
              Face Liveness Accuracy
            </p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 text-center">
            <h2 className="text-4xl font-bold text-cyan-400">
              90%
            </h2>
            <p className="mt-2 text-slate-300">
              Voice Verification Accuracy
            </p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 text-center">
            <h2 className="text-4xl font-bold text-cyan-400">
              3
            </h2>
            <p className="mt-2 text-slate-300">
              Analysis Engines
            </p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 text-center">
            <h2 className="text-4xl font-bold text-cyan-400">
              XAI
            </h2>
            <p className="mt-2 text-slate-300">
              Explainable Decisions
            </p>
          </div>

        </div>

      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 mb-28">

        <h2 className="text-4xl font-bold text-center mb-14">
          Core Authentication Capabilities
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          <div className="bg-slate-900/70 backdrop-blur-lg border border-slate-800 rounded-2xl p-8 hover:border-cyan-500 transition">
            <FaShieldAlt size={38} className="text-cyan-400 mb-5" />

            <h3 className="text-xl font-semibold mb-3">
              Face Liveness
            </h3>

            <p className="text-slate-300">
              Detect presentation attacks using LBP, HOG,
              HSV features and ensemble machine learning.
            </p>
          </div>

          <div className="bg-slate-900/70 backdrop-blur-lg border border-slate-800 rounded-2xl p-8 hover:border-cyan-500 transition">
            <FaMicrophone size={38} className="text-cyan-400 mb-5" />

            <h3 className="text-xl font-semibold mb-3">
              Voice Analysis
            </h3>

            <p className="text-slate-300">
              Verify voice authenticity and identify replay attacks, synthetic speech and suspicious vocal patterns using advanced spectral analysis.
            </p>
          </div>

          <div className="bg-slate-900/70 backdrop-blur-lg border border-slate-800 rounded-2xl p-8 hover:border-cyan-500 transition">
            <FaVideo size={38} className="text-cyan-400 mb-5" />

            <h3 className="text-xl font-semibold mb-3">
              Lip Sync Verification
            </h3>

            <p className="text-slate-300">
              Evaluate consistency between spoken audio and facial
              movements to strengthen media authenticity assessment.
            </p>
          </div>

          <div className="bg-slate-900/70 backdrop-blur-lg border border-slate-800 rounded-2xl p-8 hover:border-cyan-500 transition">
            <FaBrain size={38} className="text-cyan-400 mb-5" />

            <h3 className="text-xl font-semibold mb-3">
              Explainable AI
            </h3>

            <p className="text-slate-300">
              Generate trust scores and transparent
              explanations behind every decision.
            </p>
          </div>

        </div>

      </section>

      {/* Workflow */}
      <section className="max-w-7xl mx-auto px-6 mb-28">

        <h2 className="text-4xl font-bold text-center mb-14">
          Authentication Pipeline
        </h2>

        <div className="grid md:grid-cols-5 gap-4 text-center">

          {[
            
  "Upload Media",
  "Authenticity Analysis",
  "Behavior Verification",
  "Trust Score Fusion",
  "Authentication Report",
          ].map((step, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6"
            >
              <div className="text-cyan-400 text-2xl font-bold mb-3">
                {index + 1}
              </div>

              <p>{step}</p>
            </div>
          ))}
        </div>

      </section>

      {/* CTA */}
      <section className="px-6 pb-24">

        <div className="max-w-5xl mx-auto text-center bg-slate-900/60 border border-slate-800 rounded-3xl p-12">

          <h2 className="text-4xl font-bold mb-5">
            Start Media Authentication
          </h2>

          <p className="text-slate-300 mb-8">
            Upload video or audio and receive a comprehensive
            authentication report including trust score,
            authenticity indicators and explainable reasoning.
          </p>

          <Link
            to="/video"
            className="inline-block bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl font-semibold"
          >
            Launch Analyzer
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Home;