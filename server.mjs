import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { randomUUID } from "node:crypto";
process.umask(0o077);
const db = new DatabaseSync(process.env.BOOKINGS_DB || "appointments.sqlite");
db.exec(
  "CREATE TABLE IF NOT EXISTS bookings(slot TEXT PRIMARY KEY, reference TEXT UNIQUE, name TEXT, email TEXT, destination TEXT, topic TEXT, created TEXT DEFAULT CURRENT_TIMESTAMP)",
);
const slots = () => {
  const dates = [];
  for (let i = 1; i <= 14; i++) {
    const date = new Date(Date.now() + 19800000 + i * 86400000);
    if (date.getUTCDay())
      for (const t of ["10:00", "11:30", "14:00", "16:30"])
        dates.push(date.toISOString().slice(0, 10) + "T" + t);
  }
  return dates;
};
const host = "127.0.0.1",
  port = Number(process.env.PORT || 8192);
createServer(async (req, res) => {
  const path = req.url.split("?")[0];
  function json(code, obj) {
    res.writeHead(code, {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    });
    res.end(JSON.stringify(obj));
  }
  try {
    if (path === "/api/slots" && req.method === "GET") {
      const busy = new Set(
        db
          .prepare("SELECT slot FROM bookings")
          .all()
          .map((r) => r.slot),
      );
      return json(
        200,
        slots().filter((s) => !busy.has(s)),
      );
    }
    if (path === "/api/bookings" && req.method === "POST") {
      if (
        req.headers["content-type"] !== "application/json" ||
        !["localhost:" + port, host + ":" + port].includes(req.headers.host) ||
        req.headers.origin !== "http://" + req.headers.host
      )
        return json(403, {});
      let body = "";
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 4096) return json(413, {});
      }
      const { slot, name, email, destination, topic } = JSON.parse(body);
      if (
        !slots().includes(slot) ||
        typeof name !== "string" ||
        !name.trim() ||
        name.length > 100 ||
        typeof email !== "string" ||
        email.length > 254 ||
        !/^\S+@[^@\s]+\.[^@\s]+$/.test(email) ||
        typeof destination !== "string" ||
        !destination.trim() ||
        destination.length > 80 ||
        typeof topic !== "string" ||
        !topic.trim() ||
        topic.length > 80
      )
        return json(400, {});
      const reference = randomUUID();
      const { changes } = db
        .prepare(
          "INSERT OR IGNORE INTO bookings(slot,reference,name,email,destination,topic) VALUES(?,?,?,?,?,?)",
        )
        .run(slot, reference, name.trim(), email.trim(), destination, topic);
      return changes ? json(201, { reference }) : json(409, {});
    }
    const file = path === "/" ? "/index.html" : path;
    if (
      !/^\/(index\.html|(dha|haad|prometric|nclex)-coaching-in-hyderabad\.html|course-[a-z-]+\.html|robots\.txt|sitemap\.xml)$/.test(
        file,
      )
    )
      return json(404, {});
    const data = readFileSync("dist" + file);
    res.writeHead(200, {
      "Content-Type":
        (file.endsWith("html")
          ? "text/html"
          : file.endsWith("xml")
            ? "application/xml"
            : "text/plain") + "; charset=utf-8",
      "X-Robots-Tag": "noindex",
    });
    res.end(data);
  } catch (e) {
    json(e.code === "ENOENT" ? 404 : 400, {});
  }
}).listen(port, host);
