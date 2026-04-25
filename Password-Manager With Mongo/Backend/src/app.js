const express = require('express')
const cors = require('cors')
const app = express()

const dataModel = require('./models/db.models')

app.use(cors())
app.use(express.json())

app.get('/', async (req, res) => {
    const allPasswords = await dataModel.find()
    res.status(200).json(allPasswords)
})

app.post('/', async (req, res) => {
    const data = req.body
    const dataCollection = await dataModel.create({
        id: data.id,
        site: data.site,
        username: data.username,
        password: data.password
    })
    res.status(201).json({ message: "Password saved successfully", dataCollection })
})

app.put('/', async (req, res) => {
    const data = req.body
    const updatedPassword = await dataModel.findOneAndUpdate(
        { id: data.id },
        {
            site: data.site,
            username: data.username,
            password: data.password
        },
        { new: true }
    )
    res.status(200).json({ message: "Password updated successfully", updatedPassword })
})

app.delete('/', async (req, res) => {
    const data = req.body
    const deletedPassword = await dataModel.findOneAndDelete({ id: data.id })
    res.status(200).json({ message: "Password deleted successfully", deletedPassword })
})

module.exports = app
