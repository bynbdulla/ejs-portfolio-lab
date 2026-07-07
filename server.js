const express = require("express");
const morgan = require("morgan");
const path = require("path");

const app = express();
app.use

const skills = [
  {
    id: 1,
    name: "HTML",
    category: "Frontend",
    level: "Intermediate",
    description: "I can use semantic HTML to structure a web page.",
  },
  {
    id: 2,
    name: "CSS",
    category: "Frontend",
    level: "Intermediate",
    description:
      "I can style pages using selectors, colors, spacing, and layout.",
  },
  {
    id: 3,
    name: "JavaScript",
    category: "Programming",
    level: "Beginner",
    description:
      "I can use variables, functions, conditionals, loops, arrays, and objects.",
  },
  {
    id: 4,
    name: "DOM Manipulation",
    category: "Frontend",
    level: "Beginner",
    description: "I can select elements and respond to user events.",
  },
  {
    id: 5,
    name: "Express",
    category: "Backend",
    level: "Learning",
    description:
      "I can create server routes and send responses to the browser.",
  },
  {
    id: 6,
    name: "EJS",
    category: "Backend",
    level: "Learning",
    description: "I can render dynamic HTML pages using server data.",
  },
];

const projects = [
  {
    id: 1,
    title: "XO Game",
    description: "2 players each one will be either X , or O ",
    technologies: ["HTML", "CSS", "JAVASCRIPT"],
    features: [
      "switching turns between the 2 users",
      "checking winner function",
      "Restart button",
    ],
    status: "Completed",
    reflection: "The project helped me have a good foundation about JavaScript",
  },
  {
    id: 2,
    title: "Rock, paper, scissors",
    description: "2 players every player has his turn to choose on of the 3 choices then check which one is the winner ",
    technologies: ["HTML", "CSS", "JAVASCRIPT"],
    features: [
      "switching turns between the 2 users",
      "checking winner function",
      "Restart button",
    ],
    status: "Completed",
    reflection: "The project helped me have a good foundation about JavaScript",
  },
  {
    id: 3,
    title: "Memory cards game",
    description: "1 player, he will try to get all the matching pairs to win without losing lives",
    technologies: ["HTML", "CSS", "JAVASCRIPT"],
    features: [
      "checking winner function",
      "Restart button",
      'limited tries'
    ],
    status: "Completed",
    reflection: "The project helped me have a good foundation about JavaScript",
  },
];

//middleware
app.use(express.static(path.join(__dirname, "public")));
app.use(morgan("dev"));

app.get("/test", function (req, res) {
  res.send("Hi again");
});

app.get("/", function (req, res) {
  res.render("home.ejs");
});

app.get('/skills', function(req,res){
    res.render('skills.ejs',{
        skills: skills
    })
})

app.get('/projects', function(req,res){
    res.render('projects.ejs',{
        projects : projects
    })
})

app.get('/projects/:projectId', function(req,res){
    const pId = Number(req.params.projectId) 
    res.render('projects-show.ejs', {
     projects : projects,
     projectId : pId
    }
    )

})


app.listen(3000, function () {
  console.log("Listening on port 3000 🎀");
});
