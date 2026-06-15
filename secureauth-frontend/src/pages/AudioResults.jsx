import { useLocation, Link } from "react-router-dom";
import {
  FaMicrophone,
  FaExclamationTriangle,
  FaCheckCircle,
  FaArrowLeft,
} from "react-icons/fa";

function AudioResults() {
  const { state } = useLocation();

  if (!state) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">
            No Analysis Data Found
          </h1>

          <Link
            to="/audio"
            className="bg-cyan-500 px-6 py-3 rounded-xl"
          >
            Analyze Audio
          </Link>
        </div>
      </div>
    );
  }

  const spoof = Math.round(
    state.spoof_probability * 100
  );

  const human = Math.round(
    state.bonafide_probability * 100
  );

  const riskLevel =
    spoof >= 80
      ? "HIGH"
      : spoof >= 50
      ? "MEDIUM"
      : "LOW";

  const verdict =
    spoof > 50
      ? "SUSPICIOUS AUDIO"
      : "AUTHENTIC AUDIO";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white">

      {/* Navbar */}

      <nav className="flex justify-between items-center px-8 py-5 border-b border-slate-800">

        <div>
          <h1 className="text-2xl font-bold text-cyan-400">
            SecureAuth AI
          </h1>

          <p className="text-xs text-slate-400">
            Voice Authenticity Verification
          </p>
        </div>

        <Link
          to="/audio"
          className="flex items-center gap-2 hover:text-cyan-400"
        >
          <FaArrowLeft />
          Back
        </Link>

      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Header */}

        <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-10 text-center mb-10">

          <FaMicrophone
            size={60}
            className="mx-auto text-cyan-400 mb-5"
          />

          <h2 className="text-cyan-400 uppercase tracking-widest text-sm">
            SecureAuth AI
          </h2>

          <h1 className="text-5xl font-bold mt-3">
            Voice Authentication Report
          </h1>

          <p className="text-slate-400 mt-4">
            AI-Powered Voice Authenticity Assessments
          </p>

        </div>

        {/* Verdict Banner */}

        <div
          className={`rounded-3xl p-8 mb-10 text-center border ${
            spoof > 50
              ? "bg-red-900/30 border-red-500"
              : "bg-green-900/30 border-green-500"
          }`}
        >
          {spoof > 50 ? (
            <FaExclamationTriangle
              size={60}
              className="mx-auto mb-4 text-red-400"
            />
          ) : (
            <FaCheckCircle
              size={60}
              className="mx-auto mb-4 text-green-400"
            />
          )}

          <h2 className="text-4xl font-bold">
            {verdict}
          </h2>

        </div>

        {/* Metrics */}

        <div className="grid md:grid-cols-3 gap-6 mb-10">

          <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 text-center">

            <h3 className="text-slate-400">
              Authenticity Score
            </h3>

            <p className="text-6xl font-bold text-green-400 mt-4">
              {human}%
            </p>

          </div>

          <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 text-center">

            <h3 className="text-slate-400">
              Suspicion Score
            </h3>

            <p className="text-6xl font-bold text-red-400 mt-4">
              {spoof}%
            </p>

          </div>

          <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 text-center">

            <h3 className="text-slate-400">
              Risk Level
            </h3>

            <p
              className={`text-6xl font-bold mt-4 ${
                riskLevel === "HIGH"
                  ? "text-red-400"
                  : riskLevel === "MEDIUM"
                  ? "text-yellow-400"
                  : "text-green-400"
              }`}
            >
              {riskLevel}
            </p>

          </div>

        </div>

        {/* Confidence Bars */}

        <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 mb-10">

          <h2 className="text-2xl font-bold mb-8">
            Authentication Confidence
          </h2>

          <div className="mb-8">

            <div className="flex justify-between mb-2">
              <span>Authenticity Confidence</span>
              <span>{human}%</span>
            </div>

            <div className="w-full bg-slate-800 rounded-full h-4">

              <div
                className="bg-green-500 h-4 rounded-full"
                style={{
                  width: `${human}%`,
                }}
              />

            </div>

          </div>

          <div>

            <div className="flex justify-between mb-2">
              <span>Suspicion Confidence</span>
              <span>{spoof}%</span>
            </div>

            <div className="w-full bg-slate-800 rounded-full h-4">

              <div
                className="bg-red-500 h-4 rounded-full"
                style={{
                  width: `${spoof}%`,
                }}
              />

            </div>

          </div>

        </div>

        {/* Explainable AI */}

        <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 mb-10">

          <h2 className="text-2xl font-bold mb-6">
            Explainable AI Analysis
          </h2>

          <div className="space-y-4">

            <div className="bg-slate-800 rounded-xl p-4">
              Voice classification performed using MFCC,
              Chroma, Spectral Centroid, RMS Energy and
              temporal audio characteristics.
            </div>

            <div className="bg-slate-800 rounded-xl p-4">
              The model compared extracted voice features
              against learned authentic and suspicious
              speech patterns derived from ASVspoof datasets.
            </div>

            <div className="bg-slate-800 rounded-xl p-4">
              Overall authenticity assessment favors
              {spoof > 50
                ? " spoofed or synthetic speech."
                : " genuine human speech."}
            </div>

          </div>

        </div>

        {/* Actions */}

        <div className="flex justify-center gap-4">

          <Link
            to="/audio"
            className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl font-semibold"
          >
            Verify Another Recording
          </Link>

          <Link
            to="/"
            className="border border-slate-600 hover:border-cyan-500 px-8 py-4 rounded-xl font-semibold"
          >
            Home
          </Link>

        </div>

      </div>

    </div>
  );
}

export default AudioResults;