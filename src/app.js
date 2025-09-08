const express = require('express');

const { connectDB } = require('./config/database');
const { User } = require('./model/user');

const app = express()
app.use(express.json());

app.use('/gettodo', async (req, res) => {
    try {
        const todo = await User.find({})
        res.send(todo)
    } catch (error) {
        res.status(500).send({ error: 'Getting Item' });
    }
});
app.use('/addtodo', async (req, res) => {
    const data = req.body;
    try {
        const user = await User.insertmany([data])
    } catch (error) {
        res.status(500).send({ error: 'Adding Item' })
    }
});
app.use('/updatetodo/:id', async (req, res) => {
    const data = req.body;
    const { id } = req.params;
    try {
        const user = await User.findByIdAndUpdate(id, data, {
            returnDocument: 'after'
        });
        res.send(user);
    } catch (error) {
        res.status(500).send({ error: 'Updating Item' });
    }
});
app.use('/deleteUser/:id', async (req, res) => {
    const { id } = req.params
    try {
        await User.findByIdAndDelete(id)
        res.send('User deleted successfully !')
    } catch (error) {
        res.status(500).send('Error deleting user')
    }
})
connectDB.then(() => {
    console.log("Connected to Database");
    app.listen(3000, () => {
        console.log("Server is Running on port 3000")
    })
}).catch((error) => {
    console.error('Database Connection Error', error)
});