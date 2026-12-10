const express = require("express")
const db = require("../db")

const router = express.Router()

// slaves тут поработители

router.post("/", (req, res) => {

        // name TEXT NOT NULL,
        // color TEXT NOT NULL DEFAULT('black'),
        // weight INTEGER NOT NULL,
        // plantation_id INTEGER NOT NULL,
        // FOREIGN KEY (plantation_id) REFERENCES plantation(id) ON DELETE CASCADE

    const name = String(req.body?.name ?? "").trim()

    const product = String(req.body?.product ?? "").trim()

    const weight = Number(req.body?.weight)

    const plantation_id = Number(req.body?.plantation_id)

    const plantation_id_check = db.prepare("SELECT * FROM plantations WHERE id = ?").get(plantation_id)

    if (!plantation_id_check) return res.status(404).json({error: "plantation_id не найден"})

    if (!Number.isInteger(weight) || weight <= 0) {
        return res.status(400).json({ error: "weight должен быть целым положительным числом" })
    }

    color = String(req.body?.color ?? "").trim()

    if (!color) {
        color = "black"
    }

    if (!plantation_id) {
        return res.status(400).json({ error: "plantation_id обязателен" })
    }

    if (!name) {
        return res.status(400).json({ error: "name обязателен" })
    }

    if (!weight) {
        return res.status(400).json({ error: "weight обязателен" })
    }


    const result = db.prepare("INSERT INTO slaves (name, weight, plantation_id) values (?,?,?)").run(name,weight,plantation_id)

    const slaves = db.prepare("SELECT * FROM slaves WHERE id = ?").get(result.lastInsertRowid)

    res.status(201).json(slaves)
})

router.patch(("/:id"), (req,res) => {

        // name TEXT NOT NULL,
        // color TEXT NOT NULL DEFAULT('black'),
        // weight INTEGER NOT NULL,
        // plantation_id INTEGER NOT NULL,
        // FOREIGN KEY (plantation_id) REFERENCES plantation(id) ON DELETE CASCADE

    const id = Number(req.params.id)

    const name = String(req.body?.name ?? "").trim()

    const weight = Number(req.body?.weight)

    const color = String(req.body?.color ?? "").trim()


    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "id должен быть целым положительным числом" })
    }

    if (weight) {
        result = db.prepare("UPDATE slaves SET weight = ? WHERE id = ?").run(weight,id)
    }

    if (name) {
        result = db.prepare("UPDATE slaves SET name = ? WHERE id = ?").run(name,id)
    }

    if (color) {
        result = db.prepare("UPDATE slaves SET color = ? WHERE id = ?").run(color,id)
    }

    const slaves = db.prepare("SELECT * FROM slaves WHERE id = ?").get(id)
    res.status(200).json(slaves)
})

router.get("/", (req, res) => {
    const slaves = db.prepare("SELECT * FROM slaves ORDER BY id").all()
    res.json(slaves)
})

router.get("/:id", (req, res) => {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "id должен быть целым положительным числом" })

    }

    const slaves = db.prepare("SELECT * FROM slaves WHERE id = ?").get(id)

    if (!slaves) return res.status(404).json({error: "Продукт не найден"})

    res.json(slaves)
    
})


router.delete("/:id", (req, res) => {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "id должен быть целым положительным числом" })

    }

    const results = db.prepare("DELETE FROM slaves WHERE id = ?").run(id)

    if (results.changes === 0) {
        return res.status(404).json({ error: "Раб не найден" })
    }

    res.status(204).end()

})





module.exports = router