import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("PR Review Agent Running");
});

app.post("/webhook", (req, res) => {

  const action = req.body.action;

  if (action === "opened") {

    console.log("PR Opened");

    console.log(
      "PR Number:",
      req.body.pull_request?.number
    );

    console.log(
      "Title:",
      req.body.pull_request?.title
    );

    console.log(
      "Created By:",
      req.body.pull_request?.user?.login
    );
  }

  res.sendStatus(200);
});

app.listen(3000, () => {
  console.log("Server running");
});