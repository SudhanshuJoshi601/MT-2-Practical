
import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

// Initial events
let events = [
    {
        id: 1,
        name: "Web Dev Bootcamp",
        club: "Coding Club",
        category: "Technical",
        fee: 200,
        seatsLeft: 30
    },
    {
        id: 2,
        name: "Photography Walk",
        club: "Photo Club",
        category: "Cultural",
        fee: 100,
        seatsLeft: 0
    },
    {
        id: 3,
        name: "24-Hour Hackathon",
        club: "Coding Club",
        category: "Technical",
        fee: 300,
        seatsLeft: 12
    }
];

// Q1. HTML responses

app.get("/", (req, res) => {
    res.status(200).send(`
        <h1>Welcome to College Fest!</h1>
        <p>Register for exciting college events.</p>
    `);
});

app.get("/rules", (req, res) => {
    res.status(200).send(`
        <h1>Event Rules</h1>
        <ul>
            <li>Register before the event starts.</li>
            <li>Carry your college ID card.</li>
            <li>Follow the instructions of event coordinators.</li>
        </ul>
    `);
});

// Q2. JSON responses

app.get("/events", (req, res) => {
    res.status(200).json(events);
});

app.get("/events/:id", (req, res) => {
    const id = Number(req.params.id);
    const event = events.find(e => e.id === id);

    if (!event) {
        return res.status(404).json({
            message: "Event not found"
        });
    }

    res.status(200).json(event);
});

// Q3. Add event

app.post("/events", (req, res) => {
    const { id, name, club, category, fee, seatsLeft } = req.body;

    if (
        id === undefined ||
        !name ||
        !club ||
        !category ||
        fee === undefined ||
        seatsLeft === undefined
    ) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    if (typeof fee !== "number" || fee <= 0) {
        return res.status(400).json({
            message: "Fee must be a positive number"
        });
    }

    if (events.some(e => e.id === Number(id))) {
        return res.status(409).json({
            message: "Event ID already exists"
        });
    }

    const newEvent = {
        id: Number(id),
        name,
        club,
        category,
        fee,
        seatsLeft
    };

    events.push(newEvent);

    res.status(201).json({
        message: "Event added successfully",
        event: newEvent
    });
});

// Update event

app.put("/events/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = events.findIndex(e => e.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Event not found"
        });
    }

    const { id: ignoredId, ...updatedDetails } = req.body;

    events[index] = {
        ...events[index],
        ...updatedDetails,
        id: events[index].id
    };

    res.status(200).json({
        message: "Event updated successfully",
        event: events[index]
    });
});

// Delete event

app.delete("/events/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = events.findIndex(e => e.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Event not found"
        });
    }

    const deletedEvent = events.splice(index, 1)[0];

    res.status(200).json({
        message: "Event deleted successfully",
        event: deletedEvent
    });
});

// Register student

app.post("/events/:id/register", (req, res) => {
    const id = Number(req.params.id);
    const event = events.find(e => e.id === id);

    if (!event) {
        return res.status(404).json({
            message: "Event not found"
        });
    }

    if (event.seatsLeft <= 0) {
        return res.status(400).json({
            message: "No seats available"
        });
    }

    event.seatsLeft--;

    res.status(200).json({
        message: "Student registered successfully",
        event
    });
});

// Q4. Unknown route

app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Error handling middleware

app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            message: "Invalid JSON format"
        });
    }

    console.error(err);

    res.status(500).json({
        message: "Internal Server Error"
    });
});

// Start server

app.listen(PORT, () => {
    console.log(`Express Server running at http://localhost:${PORT}`);
});
