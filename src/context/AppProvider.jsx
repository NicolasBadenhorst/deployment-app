import { useState } from "react";
import { AppContext } from "./AppContext";

function AppProvider({ children }) {
    const [user, setUser] = useState(null);

    const [events, setEvents] = useState([
        {
            id: 1,
            eventName: "Marathon",
            date: "2026-06-12",
            time: "10:00",
            description: "10km Marathon",
            location: "Paarl",
        },
        {
            id: 2,
            eventName: "Music Festival",
            date: "2026-07-02",
            time: "18:30",
            description: "Live performances from local artists.",
            location: "Cape Town",
        },
        {
            id: 3,
            eventName: "Gaming Tournament",
            date: "2026-09-21",
            time: "14:00",
            description: "Competitive gaming event with multiple tournaments.",
            location: "Durban ICC",
        }
    ]);

    return (
        <AppContext.Provider
            value={{user, setUser, events, setEvents}}
        >
            {children}
        </AppContext.Provider>
    )
}

export default AppProvider;