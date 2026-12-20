const request = require("supertest");
const app = require("./app");

describe("GET /health", () => {
  it("returns 200 and health payload", async () => {
    const res = await request(app)
      .get("/health")
      .expect("Content-Type", /json/)
      .expect(200);

    expect(res.body).toEqual({ ok: true });
  });
});
