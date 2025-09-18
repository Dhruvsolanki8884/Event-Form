import React, { useState } from "react";
import EventForm from "./EventForm";
import EventPreview from "./EventPreview";

export default function App() {
  const [eventData, setEventData] = useState(null);

  const handleFormSubmit = (data) => {
    setEventData(data);
    console.log("Validated Data:", data);
  };

  const handleResetPreview = () => {
    setEventData(null);
  };

  return (
    <div>
      <EventForm onSubmit={handleFormSubmit} onReset={handleResetPreview} />
      <EventPreview event={eventData} />
    </div>
  );
}
