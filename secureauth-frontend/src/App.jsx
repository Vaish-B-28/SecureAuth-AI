import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import VideoDetection from "./pages/VideoDetection";
import AudioDetection from "./pages/AudioDetection";
import Results from "./pages/Results";
import About from "./pages/About";
import AudioResults from "./pages/AudioResults";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/video"
          element={<VideoDetection />}
        />

        <Route
          path="/audio"
          element={<AudioDetection />}
        />

        <Route
          path="/audio-results"
          element={<AudioResults />}
        />

        <Route
          path="/results"
          element={<Results />}
        />

        <Route
          path="/about"
          element={<About />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;