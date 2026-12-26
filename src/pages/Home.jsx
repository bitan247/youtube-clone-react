import videos from "../data/videos";
import VideoCard from "../components/VideoCard";
import CategoryBar from "../components/CategoryBar";

function Home({ searchTerm }) {
  const filteredVideos = videos.filter((video) =>
    video.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );
  return (
    <div className="p-6">
      <CategoryBar />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVideos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
}

export default Home;
