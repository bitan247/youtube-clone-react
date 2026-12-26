const categories = [
  "All",
  "Music",
  "Gaming",
  "Programming",
  "News",
  "Podcasts",
  "React",
  "Live",
  "Recently Uploaded",
];

function CategoryBar() {
  return (
    <div className="flex gap-3 overflow-x-auto py-4">
      {categories.map((category) => (
        <button
          key={category}
          className="bg-gray-200 px-4 py-2 rounded-lg whitespace-nowrap hover:bg-gray-300 transition"
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryBar;
