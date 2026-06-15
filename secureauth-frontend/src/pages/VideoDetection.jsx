import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaVideo, FaCloudUploadAlt, FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";
import API from "../services/api";

function VideoDetection() {
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleUpload = async () => {
    if (!video) {
      alert("Please select a video first.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("video", video);

      const response = await API.post(
        "/auth/verify",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      navigate("/results", {
        state: response.data,
      });

    } catch (error) {
        console.error("Upload Error:", error);

        if (error.response) {
            console.log(error.response.data);
        }

        alert("Analysis failed.");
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
            <FaVideo
              className="text-cyan-400"
              size={60}
            />
          </div>

          <h1 className="text-5xl font-bold mb-5">
            Video Authenticity Verification
          </h1>

          <p className="text-slate-300 text-lg max-w-3xl mx-auto">
            Assess facial authenticity using
            liveness verification and texture analysis.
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
              Upload Video
            </h2>

            <p className="text-slate-400 mb-8 text-center">
              Supported formats:
              MP4, MOV, AVI, MKV
            </p>

            <input
              type="file"
              accept="video/*"
              onChange={(e) =>
                setVideo(e.target.files[0])
              }
              className="mb-6"
            />

            {video && (
              <div className="bg-slate-800 px-5 py-3 rounded-xl mb-8">
                <p className="text-cyan-300">
                  Selected:
                </p>

                <p>{video.name}</p>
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
              Face Analysis
            </h3>

            <p className="text-slate-300">
              Detect spoofing attacks using
              liveness verification.
            </p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
            <h3 className="font-semibold mb-3 text-cyan-400">
              Voice Analysis
            </h3>

            <p className="text-slate-300">
              Verify vocal authenticity and identify
              replay attacks or synthetic speech patterns.
            </p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6">
            <h3 className="font-semibold mb-3 text-cyan-400">
              Explainable AI
            </h3>

            <p className="text-slate-300">
              Receive trust scores, authenticity indicators
              and transparent reasoning for every assessment.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default VideoDetection;