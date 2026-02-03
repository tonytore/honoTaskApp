import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { db } from "@/config/db";

const app = new Hono();

app.get("/", async (c) => {
  return c.text("hello world");
});

app.post("/task", async (c) => {
  try {
    const { title, description } = await c.req.json();

    const task = await db.task.create({
      data: {
        title,
        description,
      },
    });
    return c.json({
      success: true,
      data: task,
    });
  } catch (error) {
    return c.json({
      success: false,
      error: error,
    });
  }
});
app.get("/tasks", async (c) => {
  try {
    const task = await db.task.findMany({});
    return c.json({
      success: true,
      data: task,
    });
  } catch (error) {
    return c.json({
      success: false,
      error: error,
    });
  }
});

app.get("/task/:id", async (c) => {
  const task = await db.task.findUnique({
    where: {
      id: c.req.param("id"),
    },
  });
  return c.json(task);
});

serve(
  {
    fetch: app.fetch,
    port: 3000,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  }
);
