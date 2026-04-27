const express = require("express");
const bodyParser = require("body-parser");
const db = require("./database");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// Handle form submission
app.post("/TechinSevlet", (req, res) => {
  const name = req.body.txtName;
  const password = req.body.txtPwd;
  const education = req.body.txtEducation;

  if (!name || !password || !education) {
    return res.send("<h3>Please fill all fields!</h3>");
  }

  const sql = "INSERT INTO users (name, password, education) VALUES (?, ?, ?)";
  db.query(sql, [name, password, education], (err, result) => {
    if (err) {
      console.error("❌ Error inserting data:", err);
      res.send("<h3>Error saving data to database.</h3>");
    } else {
      console.log("✅ User inserted:", result);
      res.send(`<h2>✅ Welcome ${name}, your details have been saved!</h2>`);
    }
  });
});

// Start server
app.listen(3000, () => {
  console.log("🚀 Server running at http://localhost:3000");
});

  console.log("🚀 Server started on http://localhost:3000");
});
