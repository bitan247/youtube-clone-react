import {Link} from "react-router-dom";
function VideoCard({ video,small }) {
  return (
    <Link to={`/watch/${video.id}`} className={`block cursor-pointer ${small ? "flex gap-3 items-start" : " "}`}>
      <img
        src={video.thumbnail}
        alt={video.title}
        className={`aspect-video object-cover rounded-xl ${small ? "w-40":"w-full"}`}
      />

      <div className={small ? "flex-1" : "mt-3"}>
        <h2 className="font-semibold text-base line-clamp-2">{video.title}</h2>
        <p className="text-gray-600 text-sm mt-1">{video.channel}</p>

        <p className="text-gray-600 text-sm">
          {video.views} • {video.uploaded}
        </p>
      </div>
    </Link>
  );
}
export default VideoCard;
