import { useState } from "react";

//This page allows user to create their own events
function NewEvent({ addEvent }) {
  const [showForm, setShowForm] = useState(false);

  const [eventData, setEventData] = useState({
    eventName: "",
    date: "",
    time: "",
    description: "",
    location: "",
  });

  //Updates the event form state by changing only the input field that the user edits
  const handleChange = (e) => {
    setEventData({
      ...eventData,
      [e.target.name]: e.target.value,
    });
  };

  //Adds new event on submit button click
  const handleSubmit = (e) => {
    e.preventDefault();

    addEvent(eventData);

    alert("Event Added!");

    setEventData({
      eventName: "",
      date: "",
      time: "",
      description: "",
      location: "",
    });

    setShowForm(false);
  };

  return (
    <div>

      <button className="add-event-btn" onClick={() => setShowForm(true)}>
        Add New Event
      </button>

      {/* Form that pops up for users to create a new event */}
      {showForm && (
        <div className="popup">
          <form onSubmit={handleSubmit}>
            
            <input
              type="text"
              name="eventName"
              placeholder="Event Name"
              value={eventData.eventName}
              onChange={handleChange}
            />

            <input
              type="date"
              name="date"
              value={eventData.date}
              onChange={handleChange}
            />

            <input
              type="time"
              name="time"
              value={eventData.time}
              onChange={handleChange}
            />

            <textarea
              name="description"
              placeholder="Description"
              value={eventData.description}
              onChange={handleChange}
            />

            <input
              type="text"
              name="location"
              placeholder="Location"
              value={eventData.location}
              onChange={handleChange}
            />

            <br />

            <button type="submit">Save Event</button>

            <button
              type="button"
              onClick={() => setShowForm(false)}
            >
              Close
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default NewEvent;