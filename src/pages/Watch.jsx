import { useParams } from "react-router-dom";
import videos from "../data/videos";
import VideoCard from "../components/VideoCard";

function Watch() 

  {
    const { id } = useParams();

  const video = videos.find(
    (video) => video.id === Number(id)
  );
  const recommendedVideos= videos.filter((item)=>item.id!==Number(id));

  return (
    <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2"> 
      
<img
  src={video.thumbnail}
  alt={video.title}
  className="w-full aspect-video object-cover rounded-xl mb-4"
/>
      <h1 className="text-2xl font-bold">
        {video.title}
      </h1>

      <p className="text-gray-600 mt-2">
        {video.channel}
      </p>
      <p className="text-gray-600">
        {video.views} • {video.uploaded}
      </p>
      <div className="flex items-center justify-between mt-4">

  <div>
    <h3 className="font-semibold">
      {video.channel}
    </h3>

    <p className="text-gray-500 text-sm">
      100K subscribers
    </p>
  </div>

  <button className="bg-black text-white px-5 py-2 rounded-full">
    Subscribe
  </button>

</div>
<p className="mt-4">
  {video.description}
</p>
<div className="flex gap-3 mt-4">

  <button className="bg-gray-200 px-4 py-2 rounded-full">
    👍 Like
  </button>

  <button className="bg-gray-200 px-4 py-2 rounded-full">
    Share
  </button>

</div>
<div className="mt-8">

  <h2 className="text-xl font-bold mb-4">
    Comments
  </h2>

  <div className="space-y-4">

    <div>
      <p className="font-semibold">
        Eyob
      </p>
      <p className="text-gray-600">
        Great video, very helpful!
      </p>
    </div>

    <div>
      <p className="font-semibold">
    Melat
      </p>
      <p className="text-gray-600">
        I learned a lot from this.
      </p>
    </div>

  </div>

</div>
</div>
<div>
  <h2 className="font-bold text-lg mb-4">
    Recommended Videos
  </h2>
  <div className="space-y-4">
    {recommendedVideos.map((item) => (
      <VideoCard
        key={item.id}
        video={item}
      />
    ))}

  </div>
</div>
</div>
  );
  }
export default Watch;