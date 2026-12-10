const express = require("express")
const db = require("../db")
//
const router = express.Router()

router.get("/", (req, res) => {
    const tasks = db.prepare("SELECT * FROM tasks ORDER BY id").all()
    res.json(tasks)
})

router.post("/", (req, res) => {

    const title = String(req.body?.title ?? "").trim()

    const project_id = Number(req.body?.project_id)

    const projectId = db.prepare("SELECT * FROM projects WHERE id = ?").get(project_id)

    if (!Number.isInteger(project_id) || project_id <= 0) {
        return res.status(400).json({ error: "project_id должен быть целым положительным числом" })

    }

    if (!title) {
        return res.status(400).json({ error: "title обязателен" })
    }
    if (!project_id) {
        return res.status(400).json({ error: "project_id обязателен" })
    }

    if (!projectId) return res.status(404).json({error: "Проект не найден"})

    const result = db.prepare("INSERT INTO tasks (project_id,title) values (?,?)").run(project_id, title)

    const tasks = db.prepare("SELECT * FROM tasks WHERE id = ?").get(result.lastInsertRowid)



    res.status(201).json(tasks)
})

router.get("/:id", (req, res) => {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "id должен быть целым положительным числом" })

    }

    const tasks = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id)

    if (!tasks) return res.status(404).json({error: "Задача не найдена"})

    res.json(tasks)
    
})


router.delete("/:id", (req, res) => {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "id должен быть целым положительным числом" })

    }

    const results = db.prepare("DELETE FROM tasks WHERE id = ?").run(id)

    if (results.changes === 0) {
        return res.status(404).json({ error: "Задача не найдена" })
    }

    res.status(204).end()

})

router.patch(("/:id"), (req,res) => {
    const id = NUmber(req.params.id)

    const title = String(req.body?.title ?? "").trim()

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "id должен быть целым положительным числом" })

    }

    if (title) {
        const result = db.prepare("UPDATE projects SET title = ? WHERE id = ?").run(title)
    }

    const done = Boolean(req.body?.done ?? "")
    if (done) {
        const result = db.prepare("UPDATE projects SET done = ? WHERE id = ?").run(done)
    }

    const task = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id)
    res.status(200).json(task)
})

module.exports = router