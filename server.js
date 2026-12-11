
const express = require("express");

const app = express();

app.use(express.json());

let registrations = [
    {
        id: 501,
        participantName: "Riya Sharma",
        eventName: "Tech Fest",
        department: "CSE",
        ticketCount: 2,
        paymentStatus: "Paid"
    },
    {
        id: 502,
        participantName: "Arjun Mehta",
        eventName: "Code Sprint",
        department: "IT",
        ticketCount: 1,
        paymentStatus: "Pending"
    },
    {
        id: 503,
        participantName: "Neha Verma",
        eventName: "Tech Fest",
        department: "ECE",
        ticketCount: 3,
        paymentStatus: "Paid"
    }
];

let nextId = 504;


function validate(data) {
    return (
        typeof data.participantName === "string" &&
        data.participantName.trim() !== "" &&
        typeof data.eventName === "string" &&
        data.eventName.trim() !== "" &&
        typeof data.department === "string" &&
        data.department.trim() !== "" &&
        Number.isInteger(data.ticketCount) &&
        data.ticketCount > 0 &&
        ["Paid", "Pending"].includes(data.paymentStatus)
    );
}


app.get("/api/registrations", (req, res) => {
    res.status(200).json(registrations);
});


app.post("/api/registrations", (req, res) => {
    if (!validate(req.body)) {
        return res.status(400).json({
            message: "Invalid input"
        });
    }

    const newRecord = {
        id: nextId++,
        participantName: req.body.participantName.trim(),
        eventName: req.body.eventName.trim(),
        department: req.body.department.trim(),
        ticketCount: req.body.ticketCount,
        paymentStatus: req.body.paymentStatus
    };

    registrations.push(newRecord);

    res.status(201).json(newRecord);
});


app.get("/api/registrations/pending", (req, res) => {
    const result = registrations.filter(
        r => r.paymentStatus === "Pending"
    );

    res.status(200).json(result);
});


app.get("/api/registrations/filter", (req, res) => {
    const department = req.query.department;

    if (!department || !department.trim()) {
        return res.status(400).json({
            message: "Department is required"
        });
    }

    const result = registrations.filter(
        r => r.department.toLowerCase() === department.trim().toLowerCase()
    );

    res.status(200).json(result);
});


app.get("/api/registrations/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid ID"
        });
    }

    const record = registrations.find(r => r.id === id);

    if (!record) {
        return res.status(404).json({
            message: "Registration not found"
        });
    }

    res.status(200).json(record);
});


app.put("/api/registrations/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid ID"
        });
    }

    const index = registrations.findIndex(r => r.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Registration not found"
        });
    }

    if (!validate(req.body)) {
        return res.status(400).json({
            message: "Invalid input"
        });
    }

    registrations[index] = {
        id: id,
        participantName: req.body.participantName.trim(),
        eventName: req.body.eventName.trim(),
        department: req.body.department.trim(),
        ticketCount: req.body.ticketCount,
        paymentStatus: req.body.paymentStatus
    };

    res.status(200).json(registrations[index]);
});


app.delete("/api/registrations/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid ID"
        });
    }

    const index = registrations.findIndex(r => r.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Registration not found"
        });
    }

    registrations.splice(index, 1);

    res.status(200).json({
        message: "Registration deleted successfully"
    });
});


app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400) {
        return res.status(400).json({
            message: "Invalid JSON"
        });
    }

    res.status(500).json({
        message: "Internal Server Error"
    });
});


app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});


app.listen(3000, () => {
    console.log("Server running on port 3000");
});
