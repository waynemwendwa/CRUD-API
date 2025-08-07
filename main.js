import { Client } from "pg";
import express from "express";


//using express module
const app = express();
app.use(express.json());
//connecting to database
const con = new Client({
  host: "localhost",
  user: "admin",
  port: 5432,
  password: "admin",
  database: "first_db",
});

con.connect().then(() => console.log("connected"));

//adding to database
app.post("/postData", (req, res) => {
  const { name, email, age } = req.body;

    const insert_query = `INSERT INTO users (name, email, age) VALUES (${name}, ${email}, ${age})`;

  con.query(insert_query, [], (err, result) => {
    if (err) {
      res.send(err);
    } else {
      console.log(result);

      res.send("POSTED DATA");
    }
  });
});
//fetching all records from database
app.get("/fetchData", (req, res) => {
  const fetch_query = "Select * from users";
  con.query(fetch_query, (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.send(result.rows);
    }
  });
});
//fetching individual record
app.get("/fetchbyId/:id", (req, res) => {
  const id = req.params.id;
  const fetch_query = `Select * from users where id = ${id}`;
  con.query(fetch_query, [id], (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.send(result.rows);
    }
  });
});
//updating a record
app.put("/update/:id", (req, res) => {
  const id = req.params.id;
  const {name,email,age} = req.body;

  const update_query = `UPDATE users SET name=${name}, email=${email}, age=${age} WHERE id=${id}`;
  con.query(update_query, [], (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.send("Updated");
    }
  });
});
//deleting a record
app.delete("/delete/:id", (req, res) => {
  const id = req.params.id;
  const delete_query = "DELETE from users WHERE id = $1";
  con.query(delete_query, [id], (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.send("Deleted Successfully");
    }
  });
});

app.listen(3000, () => {
  console.log("Server is running...");
});
