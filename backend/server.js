import express from "express";

const app = express();

//app.get("/", (req, res) => {
//res.send("Server is ready");
//});

app.get("/api/jokes", (req, res) => {
  const jokes = [
    {
      id: 1,
      title: "A joke",
      content: "This is a joke",
    },
    {
      id: 2,
      title: "Another joke",
      content: "This is another joke",
    },
    {
      id: 3,
      title: "This joke",
      content: "This is third joke",
    },
    {
      id: 4,
      title: "Fourth joke",
      content: "This is fourth joke",
    },
    {
      id: 5,
      title: "Fifth joke",
      content: "This is  fifth joke",
    },
  ];
  res.send(jokes);
});
const port = process.env.PORT || 4000;

app.listen(port, () => {
  console.log(`Serve at  http://localhost:${port}`); //here hitesh has not added /jokes for that reason in initial start the server is not responding properly as it is not getting the /jokes route
});
