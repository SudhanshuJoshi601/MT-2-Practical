
// Select database
db = db.getSiblingDB("eventsDB");

// Initial setup: Insert 6 events
db.events.insertMany([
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
    },
    {
        id: 4,
        name: "Classical Dance Night",
        club: "Dance Club",
        category: "Cultural",
        fee: 150,
        seatsLeft: 40
    },
    {
        id: 5,
        name: "Startup Pitch",
        club: "E-Cell",
        category: "Business",
        fee: 250,
        seatsLeft: 8
    },
    {
        id: 6,
        name: "Quiz Mania",
        club: "Quiz Club",
        category: "General",
        fee: 50,
        seatsLeft: 0
    }
]);

// Q5. Insert new event and display Technical events

db.events.insertOne({
    id: 7,
    name: "AI Workshop",
    club: "Coding Club",
    category: "Technical",
    fee: 180,
    seatsLeft: 25
});

db.events.find({
    category: "Technical"
});


// Q6. Display events with fee between 100 and 250

db.events.find(
    {
        fee: {
            $gte: 100,
            $lte: 250
        }
    },
    {
        _id: 0,
        name: 1,
        fee: 1
    }
);


// Q7. Technical and Business events with seats available

db.events.find({
    category: {
        $in: ["Technical", "Business"]
    },
    seatsLeft: {
        $gte: 1
    }
}).sort({
    fee: 1
});


// Q8. Increase Cultural event fees by 25

db.events.updateMany(
    {
        category: "Cultural"
    },
    {
        $inc: {
            fee: 25
        }
    }
);

// Add featured tag to event ID 1 without duplicates

db.events.updateOne(
    {
        id: 1
    },
    {
        $addToSet: {
            tags: "featured"
        }
    }
);


// Q9. Perform all operations using one bulkWrite()

db.events.bulkWrite([
    {
        insertOne: {
            document: {
                id: 8,
                name: "Music Festival",
                club: "Music Club",
                category: "Cultural",
                fee: 120,
                seatsLeft: 20
            }
        }
    },
    {
        updateOne: {
            filter: {
                id: 4
            },
            update: {
                $inc: {
                    seatsLeft: -5
                }
            }
        }
    },
    {
        updateOne: {
            filter: {
                id: 12
            },
            update: {
                $set: {
                    fee: 120
                }
            },
            upsert: true
        }
    },
    {
        deleteMany: {
            filter: {
                seatsLeft: 0
            }
        }
    }
]);

// Display final collection

db.events.find();
