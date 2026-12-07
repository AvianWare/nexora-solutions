import express from "express";

const app = express();
app.set("view engine", "ejs");
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
    console.log(
        `[NEXORA DIGITAL INTELLIGENCE] ${req.method} ${req.path}`
    );

    next();
});

app.use(express.static("public"));

const employees = [
    {
        name: "Blaine Sterling",
        title: "Chief Executive Officer",
        description:
            "Providing strategic vision at a level of abstraction that prevents unnecessary details.",
        image: "/images/blaine.jpg"
    },
    {
        name: "Eli Mercer",
        title: "Senior Full-Stack Solutions Architect",
        description:
            "Builds the things management has already announced.",
        image: "/images/eli.jpg"
    },
    {
        name: "Madison Vale",
        title: "VP of People, Culture & Human Optimization",
        description:
            "Helping employees reach their full algorithmically determined potential.",
        image: "/images/madison.jpg"
    },
    {
        name: "Brent Chadwick",
        title: "Director of Strategic Alignment & Synergy",
        description:
            "Aligning strategic outcomes with other strategically aligned outcomes.",
        image: "/images/brent.jpg"
    },
    {
    name: "Rick Sanchez",
    title: "Director of Redundant Efficiency",
    description:
        "Responsible for doing the same thing more than once, just to make sure it was done right.",
    image: "/images/eli.jpg"
    }
];

function escapeHTML(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

function requestLogger(req, res, next) {
    const time = new Date().toLocaleTimeString();

    console.log(
        `[Nexora] ${time} | ${req.method} ${req.path}`
    );

    next();
}

app.use(requestLogger);


function managementAnnouncement(req, res, next) {
    res.locals.announcement =
        "Through strategically optimized digital accessibility, Nexora has successfully reduced the physical proximity requirements of global innovation.";
    next();
}

app.use(managementAnnouncement);


function teamPageTracker(req, res, next) {
    console.log(
        "[Brent] Leadership directory engagement detected."
    );

    next();
}


app.get("/request", (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport"
                  content="width=device-width, initial-scale=1.0">
            <title>Contact Nexora</title>
            <link rel="stylesheet" href="/css/styles.css">
        </head>
        <body>
            <main>
                <section>
                    <h1>Strategic Service Experience
                    Optimization Request</h1>

                    <p>
                        Tell Nexora how we can help you
                        achieve your strategic objectives.
                    </p>

                    <form action="/request" method="POST">
                        <p>
                            <label for="name">Your Name</label><br>
                            <input type="text"
                                   id="name"
                                   name="name"
                                   required>
                        </p>

                        <p>
                            <label for="category">
                                Request Category
                            </label><br>

                            <select id="category"
                                    name="category"
                                    required>
                                <option value="">
                                    Select a category
                                </option>
                                <option value="General Question">
                                    General Question
                                </option>
                                <option value="Service Request">
                                    Service Request
                                </option>
                                <option value="Strategic Alignment">
                                    Strategic Alignment
                                </option>
                                <option value="Help Understanding Nexora">
                                    Help Understanding Nexora
                                </option>
                            </select>
                        </p>

                        <p>
                            <label for="message">
                                Your Message
                            </label><br>

                            <textarea id="message"
                                      name="message"
                                      rows="5"
                                      required></textarea>
                        </p>

                        <button type="submit">
                            Submit Request
                        </button>
                    </form>
                </section>
            </main>
        </body>
        </html>
    `);
});

app.get("/team", teamPageTracker, (req, res) => {
    res.render("team", {
        pageTitle: "Meet the Nexora Leadership Team",
        departmentMessage:
        "Innovation is our strategy. Alignment is our passion.",
        managementName: "Madison Vale",
        managementMessage:
        "A busy employee is a happy employee. In the future, happiness is randomly generated by AI.",
        employees,
        activePage: "team"
    });
});

app.get("/api/services", (req, res) => {
    res.json(services);
});

// Casey finished the home route before the staffing "realignment."
app.get("/", (req, res) => {
    res.send(` 
        <link rel="stylesheet" href="/css/styles.css">
        <h1>Welcome to Nexora Solutions</h1>

        <h2>Innovating Tomorrow. Today.</h2>

        <p>
            Nexora Solutions delivers forward-thinking technology
            solutions for organizations preparing for whatever
            management has decided the future looks like this week.
        </p>

        <h2>What We Do</h2>

        <ul>
            <li>Digital transformation</li>
            <li>AI-powered innovation</li>
            <li>Strategic optimization</li>
            <li>Cross-functional synergy</li>
        </ul>
    `);
});

// TODO: Casey was working here.
app.get("/about", (req, res) => {
    res.render("about", {
        pageTitle: "About Nexora",
        companyMessage:
            "Empowering innovation through strategic synergy.",
        activePage: "about"
    });
});


app.get("/services", (req, res) => {
  res.send("We deliver scalable, AI-powered solutions that transform tomorrow's challenges into today's strategic opportunities.");
});

app.get("/ask-blaine", (req, res) => {
  res.send("Organizations can be hard to handle. The key is taking things one step at a time. Feel free to ask Blaine what grinds your gears the most.");
});

app.get("/innovation", (req, res) => {
  res.send("Nexora transforms emerging possibilities into scalable innovation ecosystems designed for tomorrow's opportunities.");
});

app.get("/careers", (req, res) => {
  //res.send("Join Nexora and become part of a future-focused culture where human potential and intelligent systems grow together.");
    res.send(`
        <link rel="stylesheet" href="/css/styles.css">
        <h1>Join the Nexora Team and Rule Your Cubicle</h1>
        <h2>Careers available:</h2>
        <section>
        <h2>Human Resources</h2>
        <p><strong>For the types of people that make you desire writing lengthy write-ups.</strong></p>
        <p>
            We need to keep trouble on the down low. 
            Snip things if they are to get out of hand.
            No nonsense. That is reserved for <strong>maximum silliness day</strong>.
        </p>
        </section>

        <section>
        <h2>Peon Engineer</h2>
        <p><strong>If flowcharts are your passion, you'll be seeing a lot more.</strong></p>
        <p>
            Senior developers make the flowcharts. You code the flowcharts.
            If you have any trouble doing that, refer back to the flowchart.
        </p>
        </section>

        <section>
        <h2>Research &amp Development</h2>
        <p><strong>We Have No Idea What They Do</strong></p>
        <p>
            I'm pretty sure they test and experiment on tech and electronics without management approval.
            However, that is okay. That is what we pay them for.
        </p>
        </section>

        <section>
        <h2>IT Solutions</h2>
        <p><strong>Must be able to afford your own fursuit.</strong></p>
        <p>
            Solve problems workers are having with their computers and servers. 
            Includes free time off for conventions. Actually, no, corporate still
            needs you when there is a convention going on.
        </p>
        </section>
    `);
});

app.get("/synergy", (req, res) => {
  res.send("Synergy happens when aligned stakeholders leverage cross-functional momentum toward shared strategic outcomes.");
});

app.get("/leadership", (req, res) => {
  res.send("Meet the leadership team at Nexora Solutions.");
});

app.get("/corporate-wisdom", (req, res) => {
  res.send("Sometimes the best thing to say, is to not ask management for a raise.");
});

app.get("/team", teamPageTracker, (req, res) => {
    res.send(`
        <link rel="stylesheet" href="/css/styles.css">
        <h1>Meet the Nexora Team</h1>

        <section class="team-member">
            <img src="/images/blaine.jpg" alt="Blaine Sterling">

            <h2>Blaine Sterling</h2>
            <p><strong>Chief Executive Officer</strong></p>
            <p>
                Providing strategic vision at a level of abstraction
                that prevents unnecessary details.
            </p>
        </section>

        <section class="team-member">
            <img src="/images/eli.jpg" alt="Eli Mercer">
            <h2>Eli Mercer</h2>
            <p><strong>Senior Full-Stack Solutions Architect</strong></p>
            <p>
                Builds the things management has already announced.
            </p>
        </section>

        <section class="team-member">
            <img src="/images/madison.jpg" alt="Madison Vale">
            <h2>Madison Vale</h2>
            <p><strong>VP of People, Culture &amp; Human Optimization</strong></p>
            <p>
                Helping employees reach their full algorithmically
                determined potential.
            </p>
        </section>

        <section class="team-member">
            <img src="/images/brent.jpg" alt="Brent Chadwick">
            <h2>Brent Chadwick</h2>
            <p><strong>Director of Strategic Alignment &amp; Synergy</strong></p>
            <p>
                Aligning strategic outcomes with other strategically
                aligned outcomes.
            </p>
        </section>
    `);
});

app.post("/request", (req, res) => {
    const name = req.body.name;
    const category = req.body.category;
    const message = req.body.message;

    if (
        typeof name !== "string" ||
        typeof category !== "string" ||
        typeof message !== "string" ||
        !name.trim() ||
        !category.trim() ||
        !message.trim()
    ) {
        return res.status(400).send(
            "Please complete all required fields."
        );
    }

    console.log("New Nexora request received.");
    console.log("Category:", category);

    res.send(`
        <h1>Request Received</h1>

        <p>Thank you, ${escapeHTML(name)}!</p>

        <p>
            Your ${escapeHTML(category)}
            request has been received.
        </p>

        <p>
            A member of our strategic engagement team
            will review your request.
        </p>

        <a href="/request">Submit another request</a>
    `);
});

app.use((req, res) => {
    res.status(404).render("404", {
        pageTitle: "Page Not Found"
    });
});

app.use((err, req, res, next) => {
    console.error("[Nexora Error]", err);

    if (res.headersSent) {
        return next(err);
    }

    res.status(500).render("500", {
        pageTitle: "Something Went Wrong"
    });
});

// TODO: Complete the missing value so the server knows which port to listen on.
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
