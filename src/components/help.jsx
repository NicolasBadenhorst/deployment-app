import NavBar from "../routes/NavBar";

//Help Tab so that if users get lost they can refer to this
function Help() {
    return(
        <div>
            <NavBar />

            <h3>How to navigate</h3>
            <p>You are provided with a navigation bar that makes navigating the
                app easy. Simply click where you'd like to go.
            </p>

            <h3>Register an Account</h3>
            <p>Click the Create Account link provided at the top of the screen.
                Once you have arrived at the page simply fill in the details and click the Create Account 
                button at the bottom.
            </p>

            <h3>Event handling</h3>
            <p>You are provided a button to add an event at the bottom of the screen.
                Each event comes with a delete and edit button, which you can use to either delete
                or edit said event.
            </p>

            <h3>Organizing Events</h3>
            <p>Stay organized by planning events early, setting clear schedules, tracking important details, and communicating effectively with attendees.
               Proper event management helps reduce stress, avoid scheduling conflicts, and create a smoother, more enjoyable experience for everyone involved.
            </p>

        </div>
    );
}

export default Help;