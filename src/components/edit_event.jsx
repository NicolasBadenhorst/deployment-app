import { useState } from "react";

//This function allows user to update and change existing events
function EditEvent( { event, updateEvent } ) {
    const [showForm, setShowForm] = useState(false);

    //Initializes values so that it shows existing events details
    const [eventData, setEventData] = useState({
        id: event.id,
        eventName: event.eventName,
        date: event.date,
        time: event.time,
        description: event.description,
        location: event.location,
    });

    //Updates the event form state by changing only the input field that the user edits
    const handleChange = (e) => {
        setEventData({
        ...eventData,
        [e.target.name]: e.target.value,
        });
    };

    //Changes fields of existing event on submit button click
    const handleSubmit = (e) => {
        e.preventDefault();

        updateEvent(eventData);

        alert("Event changed!");

        setShowForm(false);
    };

    return (
        <div>
            <button onClick={() => setShowForm(true)}>
                Edit Event
            </button>

            { showForm && (
                <div className="popup">
                    <form onSubmit={handleSubmit}>
                        
                        <input
                            type="text"
                            name="eventName"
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
                            value={eventData.description}
                            onChange={handleChange}
                        />

                        <input
                            type="text"
                            name="location"
                            value={eventData.location}
                            onChange={handleChange}
                        />

                        <br />

                        <button type="submit">Save</button>

                        <button type="button" onClick={() => setShowForm(false)}>
                            Close
                        </button>
                    </form>
            </div>
            )}

        </div>
    );
}

export default EditEvent;