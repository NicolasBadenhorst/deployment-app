import NavBar from "../routes/NavBar";
import Card from 'react-bootstrap/Card';
import NewEvent from "./new_event";
import EditEvent from "./edit_event";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function Dashboard() {

    const { events, setEvents } = useContext(AppContext);

    //Add new event to the event array
    const addEvent = (newEvent) => {

        const newEventObject = {
            //Increases events length to add new event and not overwrite existing ones
            id: events.length + 1,
            eventName: newEvent.eventName,
            date: newEvent.date,
            time: newEvent.time,
            description: newEvent.description,
            location: newEvent.location,
        };

        const updatedEvents = [...events, newEventObject];

        setEvents(updatedEvents);

    };

    //Remove event and updated the map
    const removeEvent = (id) => {
        const updated = events.filter((event) => event.id !== id);

        setEvents(updated);
    }

    const updateEvent = (updatedEvent) => {
        setEvents(events.map(event =>
            event.id === updatedEvent.id ? updatedEvent : event
        ));
    };

    //Displays the Dashboard with all user events
    return (
        <div className="dashboard-container">
            <NavBar />

            <h1 id="dashboard-head">Dashboard</h1>
            <div className="events-container">
                {events.map((event) => (
                    <Card key={event.id} className="event-card">
                        <Card.Body>
                            <Card.Title>Event: {event.eventName}</Card.Title>
                            <Card.Text>Description: {event.description}</Card.Text>
                            <Card.Text>Date: {event.date}</Card.Text>
                            <Card.Text>Time: {event.time}</Card.Text>
                            <Card.Text>Location: {event.location}</Card.Text>
                            <br/>
                            {/* Call to EditEvent to allow user to update existing events */}
                            <EditEvent event={event} updateEvent={updateEvent} />
                            <button onClick={() => removeEvent(event.id)}>
                                Remove Event
                            </button>
                        </Card.Body>
                    </Card>
                ))}
            </div>
            {/* Call to NewEvent to allow user to add events */}
            <NewEvent addEvent={addEvent}/>
            {/* <NewEvent /> */}
        </div>
    );
}

export default Dashboard;