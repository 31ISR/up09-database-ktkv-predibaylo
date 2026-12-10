const express = require("express")
const db = require("../db")

const router = express.Router()

// plantations плантация для раб0в (в основном негр0в)

router.post("/", (req, res) => {

        // area INTEGER NOT NULL,
        // product TEXT NOT NULL,
        // color_priority TEXT NOT NULL DEFAULT('black')


    const area = Number(req.body?.area ?? "")

    const product = String(req.body?.product ?? "").trim()

    color_priority = String(req.body?.color_priority ?? "").trim()

    if (!color_priority) {
        color_priority = "black"
    }

    if (!area | area > 0) {
        return res.status(400).json({ error: "area обязателен и больше 0" })
    }

    if (!product) {
        return res.status(400).json({ error: "product обязателен" })
    }


    const result = db.prepare("INSERT INTO plantations (area, product, color_priority) values (?,?,?)").run(area,product,color_priority)

    const plantations = db.prepare("SELECT * FROM plantations WHERE id = ?").get(result.lastInsertRowid)

    res.status(201).json(plantations)
})

router.patch(("/:id"), (req,res) => {
    const id = Number(req.params.id)

    const product = String(req.body?.product ?? "").trim()

    const area = Number(req.body?.area)

    const color_priority = String(req.body?.color_priority ?? "").trim()


    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "id должен быть целым положительным числом" })
    }

    if (area) {
        result = db.prepare("UPDATE plantations SET area = ? WHERE id = ?").run(area,id)
    }

    if (product) {
        result = db.prepare("UPDATE plantations SET product = ? WHERE id = ?").run(product,id)
    }

    if (color_priority) {
        result = db.prepare("UPDATE plantations SET color_priority = ? WHERE id = ?").run(color_priority,id)
    }

    const plantations = db.prepare("SELECT * FROM plantations WHERE id = ?").get(id)
    res.status(200).json(plantations)
})

router.get("/", (req, res) => {
    const plantations = db.prepare("SELECT * FROM plantations ORDER BY id").all()
    res.json(plantations)
})

router.get("/:id", (req, res) => {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "id должен быть целым положительным числом" })

    }

    const plantations = db.prepare("SELECT * FROM plantations WHERE id = ?").get(id)

    if (!plantations) return res.status(404).json({error: "Продукт не найден"})

    res.json(plantations)
    
})


router.delete("/:id", (req, res) => {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "id должен быть целым положительным числом" })

    }

    const results = db.prepare("DELETE FROM plantations WHERE id = ?").run(id)

    if (results.changes === 0) {
        return res.status(404).json({ error: "Плантация не найдена" })
    }

    res.status(204).end()

})



module.exports = router