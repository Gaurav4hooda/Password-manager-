const express = require('express')
const dotenv=require('dotenv');
const bodyparser=require('body-parser')
dotenv.config()
const cors = require('cors')
const { MongoClient } = require('mongodb');

let url = "mongodb://localhost:27017/mydb";
const client= new MongoClient(url)

const dbName="Passop"
const app = express()
const port = 3000
app.use(bodyparser.json())
app.use(cors())
client.connect();
app.get('/', async(req, res) => {
  const db=client.db(dbName)
  const collection = db.collection("passwords")
  const finalResult= await collection.find({}).toArray();
  res.json(finalResult)
})
app.post('/', async(req, res) => {
  const password=req.body
  const db =client.db(dbName)
  const collection = db.collection("passwords")
  const final=await collection.insertOne(password)
  res.send({sucess:true,result:final})
})
app.delete('/', async(req, res) => {
  const password=req.body
  const db =client.db(dbName)
  const collection = db.collection("passwords")
  const final=await collection.deleteOne(password)
  res.send({sucess:true,result:final})
})



app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:/${port}`)
})
