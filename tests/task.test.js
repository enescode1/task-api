const request = require("supertest");
const app = require("../index");

describe("Task API Tests", () => {

    test("GET /tasks should return task list", async () => {
        const res = await request(app).get("/tasks");

        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });

    test("POST /tasks should create a new task", async () => {
        const res = await request(app)
            .post("/tasks")
            .send({
                title: "Test task"
            });

        expect(res.statusCode).toBe(201);
        expect(res.body.title).toBe("Test task");
        expect(res.body.completed).toBe(false);
        expect(res.body.createdAt).toBeDefined();
    });
    test("POST /tasks should return 400 if title is missing", async () => {
        const res = await request(app)
            .post("/tasks")
            .send({});

        expect(res.statusCode).toBe(400);
        expect(res.body.message).toBe("Title is required");
    });

});
