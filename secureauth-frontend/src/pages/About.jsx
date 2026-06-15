import {
  FaHome,
  FaShieldAlt,
  FaBrain,
  FaMicrophone,
  FaVideo,
  FaDatabase,
  FaRocket,
  FaCheckCircle,
  FaCloudUploadAlt,
  FaUserShield,
  FaComments,
  FaCogs,
} from "react-icons/fa";

import { Link } from "react-router-dom";

function About() {
const pipeline = [
{
icon: "📤",
title: "Media Upload",
desc: "Video or audio content submitted for verification."
},
{
icon: "👤",
title: "Face Analysis",
desc: "Texture patterns, blink detection and liveness verification."
},
{
icon: "🎙️",
title: "Voice Analysis",
desc: "Synthetic speech, replay attacks and voice clone detection."
},
{
icon: "👄",
title: "Lip Sync",
desc: "Synchronization verification between audio and lip movement."
},
{
icon: "⚙️",
title: "Fusion Engine",
desc: "Combines outputs from multiple detection modules."
},
{
icon: "🧠",
title: "Explainable AI",
desc: "Generates transparent trust scores and reasoning."
},
{
icon: "🛡️",
title: "Final Verdict",
desc: "Authentic or suspicious media classification."
}
];

return ( <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white">

  {/* Navbar */}

  <nav className="flex justify-between items-center px-8 py-5 border-b border-slate-800 backdrop-blur-lg">

    <div>
      <h1 className="text-2xl font-bold text-cyan-400">
        SecureAuth AI
      </h1>

      <p className="text-xs text-slate-400">
        Multi-Modal Media Authentication Framework
      </p>
    </div>

    <Link
      to="/"
      className="flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition"
    >
      <FaHome />
      Home
    </Link>

  </nav>

  {/* Hero */}

  <section className="text-center py-24 px-6">

    <div className="inline-block px-5 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm mb-6">
      AI Security • Media Authentication • Explainable AI
    </div>

    <h1 className="text-7xl font-black mb-6">
      About
      <span className="text-cyan-400">
        {" "}SecureAuth AI
      </span>
    </h1>

    <p className="max-w-4xl mx-auto text-xl text-slate-300">
      A Multi-Modal Explainable Media Authentication Framework
      designed to assess the authenticity and trustworthiness
      of digital media using facial, vocal and behavioral analysis.
    </p>

  </section>

  {/* Stats */}

  <section className="max-w-7xl mx-auto px-6 mb-24">

    <div className="grid md:grid-cols-4 gap-6">

      <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 text-center">
        <h3 className="text-5xl font-bold text-cyan-400">
          92%
        </h3>
        <p className="text-slate-400 mt-3">
          Face Authentication Accuracy
        </p>
      </div>

      <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 text-center">
        <h3 className="text-5xl font-bold text-cyan-400">
          90%
        </h3>
        <p className="text-slate-400 mt-3">
          Voice Authentication Accuracy
        </p>
      </div>

      <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 text-center">
        <h3 className="text-5xl font-bold text-cyan-400">
          4
        </h3>
        <p className="text-slate-400 mt-3">
          AI Modules
        </p>
      </div>

      <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 text-center">
        <h3 className="text-5xl font-bold text-cyan-400">
          AI
        </h3>
        <p className="text-slate-400 mt-3">
          Explainable Decisions
        </p>
      </div>

    </div>

  </section>

  {/* Overview */}

  <section className="max-w-6xl mx-auto px-6 mb-24">

    <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-10">

      <h2 className="text-3xl font-bold mb-6">
        Project Overview
      </h2>

      <p className="text-slate-300 leading-8 text-lg">
        SecureAuth AI addresses the growing challenge of
        digital media authenticity and identity verification.
        The framework performs media authentication using
        face liveness verification, voice authenticity analysis,
        lip synchronization assessment and explainable artificial
        intelligence to generate transparent trust scores and
        authenticity assessments.
      </p>

    </div>

  </section>

  {/* Core Modules */}

  <section className="max-w-7xl mx-auto px-6 mb-24">

    <h2 className="text-4xl font-bold text-center mb-12">
      Core Authentication Modules
    </h2>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

      <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8">
        <FaShieldAlt size={40} className="text-cyan-400 mb-5" />
        <h3 className="text-xl font-bold mb-3">
          Face Liveness
        </h3>
        <p className="text-slate-300">
          Detects presentation attacks through texture analysis and blink verification.
        </p>
      </div>

      <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8">
        <FaMicrophone size={40} className="text-cyan-400 mb-5" />
        <h3 className="text-xl font-bold mb-3">
          Voice Analysis
        </h3>
        <p className="text-slate-300">
          Detects replay attacks, cloned voices and synthetic speech.
        </p>
      </div>

      <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8">
        <FaVideo size={40} className="text-cyan-400 mb-5" />
        <h3 className="text-xl font-bold mb-3">
          Lip Synchronization
        </h3>
        <p className="text-slate-300">
          Validates consistency between audio and visual speech.
        </p>
      </div>

      <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8">
        <FaBrain size={40} className="text-cyan-400 mb-5" />
        <h3 className="text-xl font-bold mb-3">
          Explainable AI
        </h3>
        <p className="text-slate-300">
          Generates trust scores and human-readable explanations.
        </p>
      </div>

    </div>

  </section>

  {/* Architecture */}

{/* Detection Pipeline */}

<section className="max-w-6xl mx-auto px-6 mb-24">

  <h2 className="text-4xl font-bold text-center mb-4">
    Authentication Pipeline
  </h2>


  <p className="text-center text-slate-400 max-w-3xl mx-auto mb-12">
    SecureAuth AI processes uploaded media through multiple
    verification stages before producing an explainable
    authenticity verdict.
  </p>

  <div
    className="
      bg-slate-900/70
      border
      border-slate-800
      rounded-3xl
      p-10
      backdrop-blur-sm
    "
  >

    <div className="flex flex-col items-center">

      {/* Upload */}

      <div className="bg-slate-800 px-8 py-4 rounded-2xl border border-cyan-500/40 w-72 text-center">

        <div className="text-cyan-400 font-bold text-xl">
          📤 Media Upload
        </div>

        <p className="text-sm text-slate-400 mt-2">
          Video / Audio Submission
        </p>

      </div>

      <div className="text-cyan-400 text-3xl py-3">
        ↓
      </div>

      {/* Analysis Layer */}

      <div className="grid md:grid-cols-3 gap-6 w-full">

        <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 text-center">

          <div className="text-4xl mb-3">
            👤
          </div>

          <h3 className="font-bold text-cyan-400">
            Face Analysis
          </h3>

          <p className="text-xs text-slate-400 mt-2">
            Texture & Liveness
          </p>

        </div>

        <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 text-center">

          <div className="text-4xl mb-3">
            🎙️
          </div>

          <h3 className="font-bold text-cyan-400">
            Voice Analysis
          </h3>

          <p className="text-xs text-slate-400 mt-2">
            Replay & Clone Detection
          </p>

        </div>

        <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 text-center">

          <div className="text-4xl mb-3">
            🗣️
          </div>

          <h3 className="font-bold text-cyan-400">
            Lip Synchronization
          </h3>

          <p className="text-xs text-slate-400 mt-2">
            Audio-Visual Consistency
          </p>

        </div>

      </div>

      <div className="text-cyan-400 text-3xl py-3">
        ↓
      </div>

      {/* Fusion */}

      <div className="bg-slate-800 px-8 py-4 rounded-2xl border border-purple-500/40 w-72 text-center">

        <div className="text-purple-400 font-bold text-xl">
          ⚙️ Fusion Engine
        </div>

        <p className="text-sm text-slate-400 mt-2">
          Weighted Multi-Modal Scoring
        </p>

      </div>

      <div className="text-cyan-400 text-3xl py-3">
        ↓
      </div>

      {/* XAI */}

      <div className="bg-slate-800 px-8 py-4 rounded-2xl border border-pink-500/40 w-72 text-center">

        <div className="text-pink-400 font-bold text-xl">
          🧠 Explainable AI
        </div>

        <p className="text-sm text-slate-400 mt-2">
          Trust Score & Reasoning
        </p>

      </div>

      <div className="text-cyan-400 text-3xl py-3">
        ↓
      </div>

      {/* Final */}

      <div className="bg-slate-800 px-8 py-5 rounded-2xl border border-green-500/40 w-80 text-center">

        <div className="text-green-400 font-bold text-2xl">
          🛡️ Final Verdict
        </div>

        <p className="text-sm text-slate-400 mt-2">
          Authentic / Deepfake Classification
        </p>

      </div>

    </div>

  </div>

</section>

  {/* Datasets */}

  <section className="max-w-6xl mx-auto px-6 mb-24">

    <h2 className="text-4xl font-bold text-center mb-12">
      Datasets & Models
    </h2>

    <div className="grid md:grid-cols-2 gap-8">

      <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8">
        <FaDatabase size={35} className="text-cyan-400 mb-4" />

        <h3 className="text-2xl font-bold mb-4">
          Face Authentication
        </h3>

        <p className="text-slate-300">
          Dataset: CASIA Face Anti-Spoofing
        </p>

        <p className="text-slate-300">
          Models: SVM, Random Forest, XGBoost
        </p>

        <p className="text-cyan-400 mt-4 font-bold">
          Accuracy: 92.28%
        </p>
      </div>

      <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8">
        <FaDatabase size={35} className="text-cyan-400 mb-4" />

        <h3 className="text-2xl font-bold mb-4">
          Voice Authentication
        </h3>

        <p className="text-slate-300">
          Dataset: ASVspoof2019
        </p>

        <p className="text-slate-300">
          Model: XGBoost
        </p>

        <p className="text-cyan-400 mt-4 font-bold">
          Accuracy: ~95%
        </p>
      </div>

    </div>

  </section>


  {/* Applications */}

<section className="max-w-6xl mx-auto px-6 mb-24">

  <h2 className="text-4xl font-bold text-center mb-12">
    Real-World Applications
  </h2>

  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

    <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6">
      <h3 className="text-cyan-400 font-bold mb-3">
        Online Examinations
      </h3>

      <p className="text-slate-300">
        Assess authenticity of candidate-submitted media
        during remote assessments.
      </p>
    </div>

    <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6">
      <h3 className="text-cyan-400 font-bold mb-3">
        Remote Interviews
      </h3>

      <p className="text-slate-300">
        Verify authenticity of interview recordings
        and candidate submissions.
      </p>
    </div>

    <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6">
      <h3 className="text-cyan-400 font-bold mb-3">
        Digital KYC
      </h3>

      <p className="text-slate-300">
        Support customer identity verification
        during digital onboarding.
      </p>
    </div>

    <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6">
      <h3 className="text-cyan-400 font-bold mb-3">
        Media Verification
      </h3>

      <p className="text-slate-300">
        Evaluate authenticity and trustworthiness
        of submitted media content.
      </p>
    </div>

  </div>

</section>

  {/* Future Roadmap */}

  <section className="max-w-6xl mx-auto px-6 pb-20">

    <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-10">

      <div className="flex items-center gap-3 mb-6">
        <FaRocket className="text-cyan-400" />
        <h2 className="text-3xl font-bold">
          Future Roadmap
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-4">

        {[
          "Browser Extension for Real-Time Authentication",
          "Image Authenticity Verification",
          "SHAP Explainability Visualizations",
          "Cloud Deployment",
          "Dockerized Infrastructure",
          "Real-Time Streaming Analysis"
        ].map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3 bg-slate-800 rounded-xl p-4"
          >
            <FaCheckCircle className="text-cyan-400" />
            {item}
          </div>
        ))}

      </div>

    </div>

  </section>

  <footer className="border-t border-slate-800 py-8 text-center text-slate-500">

    SecureAuth AI • Multi-Modal Explainable Media Authentication Framework

  </footer>

</div>

);
}

export default About;
