function VideoCard({ video }) {
  return (
    <div className="cursor-pointer">
      <img
        src={video.thumbnail}
        alt={video.title}
        className="w-full aspect-video object-cover rounded-xl"
      />

      <div className="mt-3">
        <h2 className="font-semibold text-base line-clamp-2">{video.title}</h2>

        <p className="text-gray-600 text-sm mt-1">{video.channel}</p>

        <p className="text-gray-600 text-sm">
          {video.views} • {video.uploaded}
        </p>
      </div>
    </div>
  );
}
export default VideoCard;
