//dependencies
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mysql = require('mysql');

//define the express opration
const app = express();
const port = 3000;

//define the cors options - cross origin for recieving the data i the json format
app.use(cors());
app.use(bodyParser.json());

//establish the connection to the database
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',  //db mysql username
    password: '', // db mysql password
    database: 'annafirm'
});

//connect to the database
db.connect(err => {
    if (err) { 
        console.error('Error connecting to the database:', err);
        return;
    }
    //start the server with port number
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
        console.log('Connected to the database');
    });
});


//define the routes for the CRUD operations
app.get('/getclients', (req,res)=>{
    const sql = 'SELECT * FROM client';
    db.query(sql, (err, results)=>{
        if(err) {
            console.error('Error fetching products:', err);
            res.status(500).json({ error: 'Failed to fetch products' });
            return;
        }
        res.json(results);
    });
});


//Insert the client
app.post('/addclient',(req,res)=>{
    const {name,email,address,password}=req.body;
    const sql='INSERT INTO client ( name, email, address, password) VALUES ( ?, ?, ?,?)';
    db.query(sql,[name, email, address,password], (err, result)=>{
        if(err){
            console.error('Error adding client:', err);
            
        }
        else{
           console.error('Successfully adding client:', result);
        }
    });
});


// Delete the Meeting record 
app.delete('/deleteclient/:id', (req, res) => {
  const id = req.params.id;
  console.log('Deleting meeting ID:', id); 

  const sql = 'DELETE FROM client WHERE id = ?';  
  db.query(sql, [id], (err, result) => { 
    if (err) {
      console.error('Error in deleting meeting:', err);  
      res.status(500).json({ error: 'Failed to delete meeting' }); 
    } else {
      console.log('Deleted rows:', result.affectedRows); 
      res.status(200).json({ message: 'Meeting deleted successfully' }); 
    }
  });
});

//define the routes for the CRUD operations
app.get('/getclientmeeting', (req,res)=>{
    const sql = 'SELECT * FROM client_meetings';
    db.query(sql, (err, results)=>{
        if(err) {
            console.error('Error fetching Meeting Records:', err);
            res.status(500).json({ error: 'Failed to fetch Meeting Records' });
            return;
        }
        res.json(results);
    });
});

//Insert the client Meeting
app.post('/addmeeting',(req,res)=>{
    const {meeting_topic,number_of_people,date_time}=req.body;
    const sql='INSERT INTO client_meetings ( meeting_topic, number_of_people, date_time) VALUES ( ?, ?, ?)';
    db.query(sql,[meeting_topic, number_of_people, date_time], (err, result)=>{
        if(err){
            console.error('Error adding client:', err);
            
        }
        else{
           console.error('Successfully adding client meeting data:', result);
        }
    });
});

// Delete the Meeting record 
app.delete('/deletemeeting/:id', (req, res) => {
  const id = req.params.id;
  console.log('Deleting meeting ID:', id); 

  const sql = 'DELETE FROM client_meetings WHERE id = ?';  
  db.query(sql, [id], (err, result) => {  
    if (err) {
      console.error('Error in deleting meeting:', err);  
      res.status(500).json({ error: 'Failed to delete meeting' });  
    } else {
      console.log('Deleted rows:', result.affectedRows);  
      res.status(200).json({ message: 'Meeting deleted successfully' });  
    }
  });
});