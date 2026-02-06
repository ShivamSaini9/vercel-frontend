import { Sparkles, Image as ImageIcon } from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import GeneratedImage from "../components/GeneratedImage";
import toast from "react-hot-toast";
import api from "../api/axios";
import { useAuth } from "../auth/AuthContext";
import { nanoid } from "nanoid";
import StyleSelect from "../components/StyleSelect";

const ImageGeneration = () => {
  const [loading, setLoading] = useState(false);
  const [imageGroup, setImageGroup] = useState([]);
  const [isPublic, setIsPublic] = useState(false);

  const [formData, setFormData] = useState({
    prompt: "",
    style: "",
    ratio: "1:1",
    count: 1,
  });

  const { user, setCredits } = useAuth();

  useEffect(() => {
    if (!user?._id) return;
    const getImages = async () => {
      setLoading(true);
      try {
        const res = await api.get("/api/v1/imageGroup/get-imageGroup");
        setImageGroup(res.data.data);
      } catch {
        toast.error("Failed to load images");
      } finally {
        setLoading(false);
      }
    };
    getImages();
  }, [user?._id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (!formData.prompt) {
      return toast.error("Prompt is required!");
    }

    try {
      setLoading(true);

      const optimisticImage = {
        tempId: nanoid(),
        url: "/samplee.jpg",
        optimistic: true,
        createdAt: new Date().toISOString(),
      };

      setImageGroup((prev = []) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const todayStr = today.toISOString().split("T")[0];
        const groupExists = prev.some(
          (g) => g.date?.split("T")[0] === todayStr,
        );
        // console.log(
        //   "groupExists:",
        //   groupExists,
        //   new Date().toISOString().split("T")[0],
        //   todayStr
        // );
        if (groupExists) {
          return prev.map((g) =>
            g.date?.split("T")[0] === todayStr
              ? { ...g, images: [optimisticImage, ...g.images] }
              : g,
          );
        }

        return [
          {
            _id: "tempGroupId",
            date: new Date(),
            images: [optimisticImage],
          },
          ...prev,
        ];
      });
      const response = await api.post("/api/v1/imageGroup/generate-image", {
        ...formData,
        isPublic,
      });

      const updatedGroup = response.data.data;

      setImageGroup((prev = []) =>
        prev.map((group) =>
          group._id === "tempGroupId" || group._id === updatedGroup._id
            ? {
                ...updatedGroup,
                images: updatedGroup.images.map((img) => ({
                  ...img,
                  optimistic: false,
                })),
              }
            : group,
        ),
      );

      setCredits(user.credits - 1);
      toast.success("Image generated successfully");
    } catch (error) {
      setImageGroup((prev) =>
        prev
          .map((g) => ({
            ...g,
            images: g.images.filter((i) => !i.optimistic),
          }))
          .filter((g) => g.images.length),
      );

      toast.error(error.response?.data?.message || "Image generation failed");
    } finally {
      setLoading(false);
    }
  };
  // return <h1>hello</h1>;

  return (
    <div className="space-y-10 relative">
      {/* Header */}

      {/* Prompt Card */}
      <motion.form
        onSubmit={handleSubmit}
        className="
         backdrop-blur-xl
         border border-white/10
     rounded-2xl p-6 space-y-5"
      >
        <textarea
          value={formData.prompt}
          onChange={(e) => setFormData({ ...formData, prompt: e.target.value })}
          placeholder="A futuristic city at night with neon lights..."
          className="w-full h-32 rounded-xl bg-black/40 border border-white/10 p-4
          text-white placeholder-slate-500 resize-none
          focus:outline-none focus:ring-1 focus:ring-cyan-400"
        />

        {/* Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StyleSelect
            name="styles"
            value={formData.style}
            disabled={loading}
            onChange={(val) => setFormData({ ...formData, style: val })}
          />
          <StyleSelect
            name="ratios"
            value={formData.ratio}
            disabled={loading}
            onChange={(val) => setFormData({ ...formData, ratio: val })}
          />
          <StyleSelect
            value={formData.count}
            disabled={loading}
            onChange={(val) => setFormData({ ...formData, count: val })}
          />
          {/* <select
            disabled
            className="rounded-xl bg-black/40 border border-white/10 p-2 text-white"
          >
            <option>1:1</option>
            <option>16:9</option>
            <option>9:16</option>
          </select>

          <select
            disabled
            className="rounded-xl bg-black/40 border border-white/10 p-2 text-white"
          >
            <option>Image Count</option>
            <option>1</option>
            <option>2</option>
            <option>3</option>
            <option>4</option>
          </select> */}
        </div>

        {/* Public Toggle */}
        <div className="flex items-center justify-between bg-black/40 border border-white/10 rounded-xl px-4 py-3">
          <span className="text-sm text-slate-300">
            {/* {isPublic ? "Public (Visible to everyone)" : "Private (Only you)"} */}
            Public (Visible to everyone)
          </span>
          <button
            type="button"
            onClick={() => setIsPublic(!isPublic)}
            className={`h-6 w-11 rounded-full transition ${
              isPublic
                ? "bg-gradient-to-r from-cyan-600 to-violet-700"
                : "bg-slate-600"
            }`}
          >
            <span
              className={`block h-4 w-4 bg-white rounded-full transition-transform ${
                isPublic ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        {/* Generate Button */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          disabled={loading}
          type="submit"
          className="w-full flex items-center justify-center gap-2
          py-3 rounded-xl font-medium
          bg-gradient-to-r from-violet-600 to-cyan-700

          text-white disabled:opacity-60"
        >
          <Sparkles size={18} />
          {loading ? "Generating..." : "Generate Image"}
        </motion.button>
      </motion.form>

      {/* Results */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">
          Generated Images
        </h2>
        <GeneratedImage imageGroup={imageGroup} loading={loading} />
      </div>
    </div>
  );
};

export default ImageGeneration;
