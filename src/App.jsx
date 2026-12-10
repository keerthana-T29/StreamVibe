
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowRow from "./components/ShowRow";
import VideoPlayer from "./components/VideoPlayer";
import { shows } from "./data/shows";

function App() {
  const trendingShows = shows.slice(0, 5);

  return (
    <div>
      <Navbar />
      <Hero />

      <ShowRow
        title="Trending Now"
        shows={trendingShows}
      />

      <ShowRow
        title="Explore All Shows"
        shows={shows}
      />

      <VideoPlayer />
    </div>
  );
}

export default App;
