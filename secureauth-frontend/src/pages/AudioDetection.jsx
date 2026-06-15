import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaMicrophone,
  FaCloudUploadAlt,
  FaArrowLeft,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import API from "../services/api";

function AudioDetection() {
  const [audio, setAudio] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleUpload = async () => {
    if (!audio) {
      alert("Please select an audio file.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append(
        "audio",
        audio
      );

      const response = await API.post(
        "/audio/verify",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      navigate("/audio-results", {
        state: response.data,
      });

    } catch (error) {

      console.error(error);

      alert(
        "Audio analysis failed."
      );

    } finally {
      setLoading(false);
    }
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
            Multi-Modal Media Authentication Framework
          </p>
        </div>

        <Link
          to="/"
          className="flex items-center gap-2 text-slate-300 hover:text-cyan-400"
        >
          <FaArrowLeft />
          Back Home
        </Link>

      </nav>

      {/* Main Content */}

      <div className="max-w-5xl mx-auto px-6 py-20">

        <div className="text-center mb-14">

          <div className="flex justify-center mb-5">
            <FaMicrophone
              className="text-cyan-400"
              size={60}
            />
          </div>

          <h1 className="text-5xl font-bold mb-5">
            Voice Authenticity Verification
          </h1>

          <p className="text-slate-300 text-lg max-w-3xl mx-auto">
            Upload an audio recording and let SecureAuth AI
            evaluate voice authenticity, replay attack indicators,
            synthetic speech characteristics and overall
            audio trustworthiness.
          </p>

        </div>

        {/* Upload Card */}

        <div className="bg-slate-900/70 backdrop-blur-lg border border-slate-800 rounded-3xl p-10">

          <div className="flex flex-col items-center">

            <FaCloudUploadAlt
              size={70}
              className="text-cyan-400 mb-6"
            />

            <h2 className="text-2xl font-semibold mb-4">
              Upload Voice Recording
            </h2>

            <p className="text-slate-400 mb-8 text-center">
              Supported formats:
              WAV, MP3, FLAC
            </p>

            <input
              type="file"
              accept=".wav,.mp3,.flac"
              onChange={(e) =>
                setAudio(
                  e.target.files[0]
                )
              }
              className="mb-6"
            />

            {audio && (
              <div className="bg-slate-800 px-5 py-3 rounded-xl mb-8">
                <p className="text-cyan-300">
                  Selected:
                </p>

                <p>{audio.name}</p>
              </div>
            )}

            <button
              onClick={handleUpload}
              disabled={loading}
              className="
                bg-cyan-500
                hover:bg-cyan-600
                px-8
                py-4
                rounded-xl
                font-semibold
                transition
                disabled:opacity-50
              "
            >
              {loading
                ? "Verifying..."
                : "Start Verification"}
            </button>

          </div>

        </div>

        {/* Feature Cards */}

        <div className="grid md:grid-cols-3 gap-6 mt-12">

          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">

            <h3 className="font-semibold mb-3 text-cyan-400">
              Voice Authenticity
            </h3>

            <p className="text-slate-300">
              Assess vocal authenticity using spectral,
              temporal and frequency-domain speech features.
            </p>

          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">

            <h3 className="font-semibold mb-3 text-cyan-400">
              Replay Detection
            </h3>

            <p className="text-slate-300">
              Identify replay attacks and suspicious
              audio playback characteristics.
            </p>

          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">

            <h3 className="font-semibold mb-3 text-cyan-400">
              Explainable AI
            </h3>

            <p className="text-slate-300">
              Receive authenticity scores,
              trust indicators and explainable reasoning.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AudioDetection;