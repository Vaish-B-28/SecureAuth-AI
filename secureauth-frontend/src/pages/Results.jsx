import { useLocation, Link } from "react-router-dom";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaDownload,
  FaHome,
} from "react-icons/fa";

function Results() {
  const { state } = useLocation();

  if (!state) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-slate-950 text-white">
        <h1 className="text-3xl font-bold mb-4">
          No Analysis Data Found
        </h1>

        <Link
          to="/video"
          className="bg-cyan-500 px-6 py-3 rounded-lg"
        >
          Analyze Video
        </Link>
      </div>
    );
  }

  const trustScore = Math.round(
    state.trust_score * 100
  );

  const faceScore = Math.round(
    state.face_result.face_score * 100
  );

  const syncScore = Math.round(
    state.sync_score * 100
  );

  const humanProbability = Math.round(
    state.voice_result.bonafide_probability * 100
  );

  const deepfakeProbability = Math.round(
    state.voice_result.spoof_probability * 100
  );

  const decision = state.decision;

  const isApproved =
  decision === "APPROVED" ||
  decision === "ACCEPTED";

  const voiceConfidence = Math.round(
  state.voice_result.bonafide_probability * 100
);

const riskLevel =
  trustScore >= 80
    ? "LOW"
    : trustScore >= 60
    ? "MEDIUM"
    : "HIGH";

  const downloadReport = () => {
    const blob = new Blob(
      [JSON.stringify(state, null, 2)],
      {
        type: "application/json",
      }
    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;

    a.download = "secureauth_report.json";

    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white">

      {/* Navbar */}

      <nav className="flex justify-between items-center px-8 py-5 border-b border-slate-800">

        <div>
          <h1 className="text-2xl font-bold text-cyan-400">
            SecureAuth AI
          </h1>

          <p className="text-xs text-slate-400">
            Analysis Results
          </p>
        </div>

        <Link
          to="/"
          className="flex items-center gap-2 hover:text-cyan-400"
        >
          <FaHome />
          Home
        </Link>

      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Header */}

        <div className="text-center mb-10">

          <h1 className="text-5xl font-bold mb-4">
            Media Authentication Report
          </h1>

          <p className="text-slate-300">
            <p className="text-slate-300">
              Multi-Modal Authenticity Assessment
            </p>
          </p>

        </div>

        {/* Decision Banner */}

<div
  className={`rounded-3xl p-8 mb-10 text-center border ${
    isApproved
      ? "bg-green-900/30 border-green-500"
      : "bg-red-900/30 border-red-500"
  }`}
>

  {isApproved ? (
    <FaCheckCircle
      size={60}
      className="mx-auto mb-4 text-green-400"
    />
  ) : (
    <FaTimesCircle
      size={60}
      className="mx-auto mb-4 text-red-400"
    />
  )}

  <h2 className="text-4xl font-bold">
  {isApproved
    ? "AUTHENTIC MEDIA"
    : "SUSPICIOUS MEDIA"}
</h2>

<p className="mt-3 text-slate-300">
  Status: {decision}
</p>

</div>

        {/* Main Metrics */}

<div className="grid md:grid-cols-4 gap-6 mb-10">

  <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 text-center">

    <h3 className="text-slate-400">
      Trust Score
    </h3>

    <p className="text-5xl font-bold text-cyan-400 mt-3">
      {trustScore}%
    </p>

  </div>

  <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 text-center">

    <h3 className="text-slate-400">
      Face Score
    </h3>

    <p className="text-5xl font-bold text-cyan-400 mt-3">
      {faceScore}%
    </p>

  </div>

  <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 text-center">

  <h3 className="text-slate-400">
    Voice Confidence
  </h3>

  <p className="text-5xl font-bold text-cyan-400 mt-3">
    {voiceConfidence}%
  </p>

</div>

  <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-6 text-center">

    <h3 className="text-slate-400">
      Risk Level
    </h3>

    <p
      className={`text-5xl font-bold mt-3 ${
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

{/* Trust Meter */}

<div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 mb-10">

  <h2 className="text-2xl font-bold mb-6">
    Trust Meter
  </h2>

  <div className="w-full bg-slate-800 rounded-full h-6">

    <div
      className={`h-6 rounded-full transition-all duration-700 ${
        trustScore >= 80
          ? "bg-green-500"
          : trustScore >= 60
          ? "bg-yellow-500"
          : "bg-red-500"
      }`}
      style={{
        width: `${trustScore}%`,
      }}
    />

  </div>

  <div className="flex justify-between mt-3 text-sm text-slate-400">

    <span>Suspicious</span>

    <span>Authentic</span>

  </div>

  <p className="mt-4 text-slate-300">
    Overall Authenticity Assessment:
    <span className="ml-2 text-cyan-400 font-bold">
      {trustScore}%
    </span>
  </p>

</div>

        {/* Detailed Analysis */}

        <div className="grid md:grid-cols-2 gap-6 mb-10">

          <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8">

            <h2 className="text-2xl font-bold mb-6">
              Face Analysis
            </h2>

            <div className="space-y-4">

              <div>
                <p className="text-slate-400">
                  Texture Score
                </p>

                <p className="text-xl">
                  {(state.face_result.texture_score * 100).toFixed(1)}%
                </p>
              </div>

              <div>
                <p className="text-slate-400">
                  Blink Score
                </p>

                <p className="text-xl">
                  {(state.face_result.blink_score * 100).toFixed(0)}%
                </p>
              </div>

            </div>

          </div>

          <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8">

            <h2 className="text-2xl font-bold mb-6">
              Voice Analysis
            </h2>

            <div className="space-y-4">

              <div>
                <p className="text-slate-400">
                  Replay/Spoof Risk
                </p>

                <p className="text-xl text-red-400">
                  {(state.voice_result.spoof_probability * 100).toFixed(1)}%
                </p>
              </div>

              <div>
                <p className="text-slate-400">
                  Authenticity Probability
                </p>

                <p className="text-xl text-green-400">
                  {(state.voice_result.bonafide_probability * 100).toFixed(1)}%
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* Lip Sync */}

        <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 mb-10">

          <h2 className="text-2xl font-bold mb-4">
            Behavior Consistency Analysis
          </h2>

          <p className="text-5xl font-bold text-cyan-400">
            {syncScore}%
          </p>

        </div>

        {/* Analysis Summary */}

<div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 mb-10">

  <h2 className="text-2xl font-bold mb-6">
    Analysis Summary
  </h2>

  <p className="text-slate-300 leading-8">

    SecureAuth AI evaluated the uploaded media using
    face liveness verification, voice authenticity assessment,
    behavior consistency analysis and multimodal score fusion.

    The framework combines multiple authenticity indicators
    to estimate the trustworthiness of digital media and
    generate an explainable trust score.

    The final trust score was

    <span className="text-cyan-400 font-bold">
      {" "}{trustScore}%{" "}
    </span>

    resulting in a

    <span className="font-bold">
      {" "}{decision}{" "}
    </span>

    verdict.

  </p>

</div>

        {/* Explainable AI */}

        <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-8 mb-10">

          <h2 className="text-2xl font-bold mb-6">
            Explainable AI Report
          </h2>

          <div className="grid gap-4">

  {state.report.reasons.map(
    (reason, index) => (
      <div
        key={index}
        className="
          bg-slate-800
          border
          border-slate-700
          rounded-xl
          p-4
          hover:border-cyan-500
          transition
        "
      >
        {reason}
      </div>
    )
  )}

</div>

        </div>

        {/* Download */}

        <div className="text-center">

          <button
            onClick={downloadReport}
            className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl font-semibold flex items-center gap-3 mx-auto"
          >
            <FaDownload />
            Download Authentication Report
          </button>

        </div>

      </div>

    </div>
  );
}

export default Results;