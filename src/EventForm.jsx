import React, { useState } from "react";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

export default function EventForm({ onSubmit, onReset }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // now each image is an object {file, heading, caption}
  const [imageBlocks, setImageBlocks] = useState([]);
  const [errors, setErrors] = useState({});

  const validate = () => {
    let errs = {};
    if (!/^[a-zA-Z0-9 ]{1,50}$/.test(title)) {
      errs.title = "Title must be alphanumeric/spaces, max 50 chars.";
    }
    if (description.length > 5000) {
      errs.description = "Description must be ≤ 5000 characters.";
    }
    if (imageBlocks.length > 5) {
      errs.images = "You can upload max 5 images.";
    }
    imageBlocks.forEach((block, i) => {
      if (
        block.file &&
        !["image/jpeg", "image/png"].includes(block.file.type)
      ) {
        errs[`image${i}`] = `Image ${i + 1} must be JPEG/PNG.`;
      }
    });
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const addImageBlock = () => {
    if (imageBlocks.length >= 5) {
      alert("You can upload maximum 5 images.");
      return;
    }
    setImageBlocks([...imageBlocks, { file: null, heading: "", caption: "" }]);
  };

  const updateImageBlock = (index, field, value) => {
    const newBlocks = [...imageBlocks];
    newBlocks[index][field] = value;
    setImageBlocks(newBlocks);
  };

  const handleReset = () => {
    setTitle("");
    setDescription("");
    setImageBlocks([]);
    setErrors({});
    if (typeof onReset === "function") onReset();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const formData = {
      title,
      description,
      images: imageBlocks.map((block) => ({
        heading: block.heading,
        caption: block.caption,
        url: block.file ? URL.createObjectURL(block.file) : null,
      })),
    };

    if (typeof onSubmit === "function") onSubmit(formData);
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white shadow rounded-lg">
      <h1 className="text-2xl font-bold mb-6">Create Event</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}
        <div>
          <label className="block mb-2 font-medium">Event Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={50}
            placeholder="Enter event title"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">{errors.title}</p>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block mb-2 font-medium">Event Description</label>
          <CKEditor
            editor={ClassicEditor}
            data={description}
            onChange={(event, editor) => setDescription(editor.getData())}
          />
          {errors.description && (
            <p className="text-red-500 text-sm mt-1">{errors.description}</p>
          )}
        </div>

        {/* Add Image Button */}
        <div>
          <button
            type="button"
            onClick={addImageBlock}
            className="mb-3 px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            + Add New Image
          </button>
          {errors.images && (
            <p className="text-red-500 text-sm mt-1">{errors.images}</p>
          )}

          {/* Image Blocks */}
          <div className="space-y-4">
            {imageBlocks.map((block, idx) => (
              <div
                key={idx}
                className="p-3 border rounded-lg flex flex-col gap-2"
              >
                <input
                  type="file"
                  accept="image/jpeg,image/png"
                  onChange={(e) =>
                    updateImageBlock(idx, "file", e.target.files[0])
                  }
                  className="border rounded px-2 py-1"
                />
                <input
                  type="text"
                  placeholder="Enter image heading"
                  value={block.heading}
                  onChange={(e) =>
                    updateImageBlock(idx, "heading", e.target.value)
                  }
                  className="border rounded px-2 py-1"
                />
                <input
                  type="text"
                  placeholder="Enter image caption"
                  value={block.caption}
                  onChange={(e) =>
                    updateImageBlock(idx, "caption", e.target.value)
                  }
                  className="border rounded px-2 py-1"
                />
                {block.file && (
                  <img
                    src={URL.createObjectURL(block.file)}
                    alt="preview"
                    className="w-20 h-20 object-cover rounded"
                  />
                )}
                {errors[`image${idx}`] && (
                  <p className="text-red-500 text-sm">
                    {errors[`image${idx}`]}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4">
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
          >
            Reset
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}
