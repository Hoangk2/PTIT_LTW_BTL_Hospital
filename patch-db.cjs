// Script to add createdAt, updatedAt, createdBy, updatedBy to all records in db.json
const fs = require("fs");
const path = require("path");

const dbPath = path.join(__dirname, "db.json");
const db = JSON.parse(fs.readFileSync(dbPath, "utf-8"));

// Base date: 2026-03-01, each record gets a slightly different time
const baseDate = new Date("2026-03-01T08:00:00.000Z");

Object.keys(db).forEach((resource) => {
  if (!Array.isArray(db[resource])) return;

  db[resource] = db[resource].map((item, index) => {
    if (item.createdAt) return item; // already has timestamps

    const createdDate = new Date(baseDate.getTime() + index * 3600000); // +1h per record
    return {
      ...item,
      createdAt: createdDate.toISOString(),
      updatedAt: createdDate.toISOString(),
      createdBy: "admin",
      updatedBy: "admin",
    };
  });
});

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), "utf-8");
console.log("✅ Done! Added createdAt, updatedAt, createdBy, updatedBy to all records.");
