// Part 1
// 1 
// A mechanism that allows Node.js to perform non-blocking I/O by offloading operations.
// ========================================================================
// 2
// it's a c library op that handles the event loop
// ========================================================================
// 3
// by Libuv cuz it's handle  it outside the main thread
// ========================================================================
// 4
// event queue > all incoming requests are pushed  to it  uses FIFO structure
// event loop > continuously checks the event queue ,If the queue is not empty, it picks a request and processes it
// callstack > the place that Node.js makes synchronous code 
// ========================================================================
// 5
// group of threads managed by libuv to handle certain asynchronous and blocking operations , The defaukt size is 4 visual threads .
// =========================================================================
// 6
// by executing it synchronously, which can block the Event Loop until the operation finishes. Non-blocking code uses asynchronous operations, allowing Node.js to continue executing other tasks while waiting for the operation to complete
// =========================================================================
// Part 2 
// 1
const fs=require("node:fs");
const express=require("express");
const app=express();
const data=fs.readFileSync("users.json","utf-8")
const port=3050;
app.use(express.json());
app.get("/users",(req,res,next)=>{   //5
    const users=JSON.parse(data)
    res.json(users)
})
app.post("/users",(req,res,next)=>{   //1
    const data=fs.readFileSync("users.json","utf-8")
    const users=JSON.parse(data)
    const {name,id,age}=req.body
    const userExsist=users.find((user)=>{
        return user.id==id
    })
    if(userExsist){
        return res.status(400).json({message:"user already exist"})
    }
    users.push({name,id,age})
    fs.writeFileSync("users.js",JSON.stringify(users,null,2))
        return res.status(201).json(users)
})
app.patch("/users/:id", (req, res, next) => {    //2
    const data = fs.readFileSync("users.json", "utf-8")
    const users = JSON.parse(data)
    const { id } = req.params
    const { name, age, email } = req.body
    const user = users.find((user) => {
        return user.id == id
    })
    if (!user) {
        return res.status(404).json({ message: "User ID not found." })
    }
    if (age !== undefined) user.age = age
    fs.writeFileSync("users.json", JSON.stringify(users, null, 2))

    return res.status(200).json({ message: "User age updated successfully." })
})
app.delete("/users{/:id}", (req, res, next) => {  //3 
    const data = fs.readFileSync("users.json", "utf-8")
    const users = JSON.parse(data)
    const id = req.params.id || req.body.id
    const userIndex = users.findIndex((user) => {
        return user.id == id
    })
    if (userIndex === -1) {
        return res.status(404).json({ message: "User ID not found." })
    }
    users.splice(userIndex, 1)
    fs.writeFileSync("users.json", JSON.stringify(users, null, 2))
    return res.status(200).json({ message: "User deleted successfully." })
})
app.get("/users/getByName", (req, res, next) => {  //4
    const data = fs.readFileSync("users.json", "utf-8")
    const users = JSON.parse(data)
    const { name } = req.query
    const user = users.find((user) => {
        return user.name.toLowerCase() == name?.toLowerCase()
    })
    if (!user) {
        return res.status(404).json({ message: "User name not found." })
    }
    return res.status(200).json(user)
})
app.get("/users/filterByAge", (req, res, next) => { //6
    const data = fs.readFileSync("users.json", "utf-8")
    const users = JSON.parse(data)
    const { age } = req.query
    const filteredUsers = users.filter((user) => {
        return user.age > Number(age) //بنحول الكويري لرقم عشان ميحصلش لغبطه 
    })
    return res.status(200).json(filteredUsers)
})
app.get("/users{/:id}", (req, res, next) => {  // نفس الديليت بس تغيير ال respond
    const data = fs.readFileSync("users.json", "utf-8")
    const users = JSON.parse(data)
    const id = req.params.id || req.body.id
    const userIndex = users.findIndex((user) => {
        return user.id == id
    })
 if (userIndex === -1) {
 return res.status(404).json({ message: "User ID not found." })
}
 return res.status(200).json(users[userIndex])
})
app.listen(port,()=>{
    console.log(`Server is online on port ${port}`);
    
})
