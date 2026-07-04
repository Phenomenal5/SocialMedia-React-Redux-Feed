import { useDispatch } from "react-redux"
import { useState } from "react";
import { Share, ImagePlus, X } from "lucide-react";
import { addPost } from "../redux/action";


const AddPost = () => {
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const dispatch = useDispatch();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setImage(reader.result);
    reader.readAsDataURL(file);
  };

  const handleAddPost = () => {
    if (!content.trim() && !image) return;
    dispatch(addPost(content.trim(), image));
    setContent("");
    setImage(null);
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="mb-3 text-lg font-semibold">Create a post</h2>
      <textarea
        placeholder="What's on your mind?"
        className="w-full resize-none rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        rows={3}
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      {image && (
        <div className="relative mt-3 w-fit">
          <img
            src={image}
            alt="Preview"
            className="max-h-60 rounded-lg object-cover"
          />
          <button
            onClick={() => setImage(null)}
            className="absolute top-2 right-2 rounded-full bg-black/60 p-1 text-white hover:bg-black"
            aria-label="Remove image"
          >
            <X size={16} />
          </button>
        </div>
      )}

      <div className="mt-4 flex items-center justify-between gap-3">
        <label className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100">
          <ImagePlus size={18} />
          <span>Photo</span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
          />
        </label>
        <button
          onClick={handleAddPost}
          disabled={!content.trim() && !image}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span>Share</span>
          <Share size={16} />
        </button>
      </div>
    </div>
  );
};

export default AddPost
