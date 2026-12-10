const express = require("express")
const db = require("../db")

const router = express.Router()

router.get("/", (req, res) => {
    const products = db.prepare("SELECT * FROM products ORDER BY id").all()
    res.json(products)
})

router.get("/:id", (req, res) => {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "id должен быть целым положительным числом" })

    }

    const products = db.prepare("SELECT * FROM products WHERE id = ?").get(id)

    if (!products) return res.status(404).json({error: "Продукт не найден"})

    res.json(products)
    
})

router.post("/", (req, res) => {

        // cost INTEGER NOT NULL,
        // title TEXT NOT NULL,
        // weight INTEGER NOT NULL,
        // quantity INTEGET NOT NULL,
        // status INTEGER NOT NULL DEFAULT 0 CHECK (done IN (0, 1))

    const cost = Number(req.body?.cost)    

    const title = String(req.body?.title ?? "").trim()

    const weight = Number(req.body?.weight)

    const quantity = Number(req.body?.quantity)

    if (!Number.isInteger(cost) || cost <= 0) {
        return res.status(400).json({ error: "cost должен быть целым положительным числом" })
    }

    if (!Number.isInteger(weight) || weight <= 0) {
        return res.status(400).json({ error: "weight должен быть целым положительным числом" })
    }

    if (!Number.isInteger(quantity) || quantity <= 0) {
        return res.status(400).json({ error: "quantity должен быть целым положительным числом" })
    }

    if (!title) {
        return res.status(400).json({ error: "title обязателен" })
    }

    if (!quantity) {
        return res.status(400).json({ error: "quantity обязателен" })
    }

    if (!weight) {
        return res.status(400).json({ error: "weight обязателен" })
    }

    if (!cost) {
        return res.status(400).json({ error: "project_id обязателен" })
    }

    const result = db.prepare("INSERT INTO products (cost,title,weight,quantity) values (?,?,?,?)").run(cost,title,weight,quantity)

    const products = db.prepare("SELECT * FROM products WHERE id = ?").get(result.lastInsertRowid)

    res.status(201).json(products)
})

router.delete("/:id", (req, res) => {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "id должен быть целым положительным числом" })

    }

    const results = db.prepare("DELETE FROM products WHERE id = ?").run(id)

    if (results.changes === 0) {
        return res.status(404).json({ error: "Продукт не найден" })
    }

    res.status(204).end()

})

router.patch(("/:id"), (req,res) => {
    const id = Number(req.params.id)

    const title = String(req.body?.title ?? "").trim()

    const weight = Number(req.body?.weight)

    const cost = Number(req.body?.cost)

    const quantity = Number(req.body?.quantity)

    const status = Boolean(req.body?.status ?? "")


    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "id должен быть целым положительным числом" })

    }

    if (weight) {
        const result = db.prepare("UPDATE products SET weight = ? WHERE id = ?").run(weight,id)
    }

    if (cost) {
        const result = db.prepare("UPDATE products SET cost = ? WHERE id = ?").run(cost,id)
    }

    if (quantity) {
        const result = db.prepare("UPDATE products SET quantity = ? WHERE id = ?").run(quantity,id)
    }

    if (title) {
        const result = db.prepare("UPDATE products SET title = ? WHERE id = ?").run(title,id)
    }

    if (status) {
        const result = db.prepare("UPDATE projects SET status = ? WHERE id = ?").run(status,id)
    }

    const products = db.prepare("SELECT * FROM products WHERE id = ?").get(id)
    res.status(200).json(products)
})


module.exports = router