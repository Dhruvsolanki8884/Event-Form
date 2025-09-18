import React from "react";

export default function EventPreview({ event }) {
  if (!event) return null;
  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white shadow rounded-lg">
      <h1 className="text-2xl font-bold mb-6">Event Preview</h1>
      <div className="mb-4">
        <h2 className="text-xl font-semibold">Title:</h2>
        <p>{event.title}</p>
      </div>
      <div className="mb-4">
        <h2 className="text-xl font-semibold">Description:</h2>
        <div
          className="prose max-w-none"
          dangerouslySetInnerHTML={{ __html: event.description }}
        />
      </div>
      <div>
        <h2 className="text-xl font-semibold mb-2">Images:</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {event.images.map((img, idx) => (
            <div
              key={idx}
              className="border p-3 rounded-lg overflow-hidden group"
            >
              <div className="relative w-full h-60 overflow-hidden rounded-lg">
                {img.url && (
                  <img
                    src={img.url}
                    alt={img.caption || `Image ${idx + 1}`}
                    className="w-full h-full object-contain transition-transform duration-300 ease-in-out group-hover:scale-110"
                  />
                )}
              </div>
              <p className="text-base mt-2 font-bold text-center">
                {img.heading}
              </p>
              <p className="text-sm mt-1 font-medium text-center">
                {img.caption}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
