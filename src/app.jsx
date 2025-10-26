import React, { useState } from "react";

export default function App() {
  const [file, setFile] = useState(null);
  const [style, setStyle] = useState("anime");
  const [resultUrl, setResultUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "cmh4e5ufe0001jm04hxc7oitq";

  const handleUpload = async () => {
    if (!file) {
      alert("Vui lòng chọn ảnh!");
      return;
    }

    setLoading(true);
    setResultUrl("");

    const formData = new FormData();
    formData.append("image", file);
    formData.append("style", style);

    try {
      const res = await fetch("https://api.magicapi.io/hair/generate", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${API_KEY}`,
        },
        body: formData,
      });

      const data = await res.json();
      if (data.image_url) {
        setResultUrl(data.image_url);
      } else {
        alert("❌ Xử lý thất bại!");
      }
    } catch (err) {
      console.error(err);
      alert("Lỗi khi kết nối API.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-white to-blue-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">🎨 AI Image Styler</h1>

      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md flex flex-col items-center">
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
          className="mb-4"
        />

        <select
          value={style}
          onChange={(e) => setStyle(e.target.value)}
          className="border border-gray-300 rounded-lg p-2 mb-4 w-full"
        >
          <option value="anime">Anime</option>
          <option value="cartoon">Cartoon</option>
          <option value="realistic">Realistic</option>
          <option value="fantasy">Fantasy</option>
          <option value="cyberpunk">Cyberpunk</option>
        </select>

        <button
          onClick={handleUpload}
          disabled={loading}
          className="bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold py-2 px-6 rounded-lg shadow hover:opacity-90 transition-all"
        >
          {loading ? "⏳ Đang xử lý..." : "✨ Tạo hình ảnh"}
        </button>

        {resultUrl && (
          <div className="mt-6 flex flex-col items-center">
            <img
              src={resultUrl}
              alt="Result"
              className="rounded-xl shadow-md mb-4 max-w-full"
            />
            <a
              href={resultUrl}
              download="styled-image.jpg"
              className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-all"
            >
              ⬇️ Tải về ảnh
            </a>
          </div>
        )}
      </div>

      <footer className="mt-8 text-gray-500 text-sm">
        Made with ❤️ by Thảo Nhi x ChatGPT
      </footer>
    </div>
  );
}
