import multer from "multer";
import path from "path";
import { getDb } from "@/lib/db";

const upload = multer({
  storage: multer.diskStorage({
    destination: path.join(process.cwd(), "public/uploads"),
    filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
  }),
});

export const config = {
  api: {
    bodyParser: false, // Required for multer
  },
};

export default async function handler(req, res) {
  if (req.method === "POST") {
    // Multer middleware
    upload.single("image")(req, res, async (err) => {
      if (err) {
        console.error("Multer Error:", err);
        return res.status(500).json({ error: "File upload failed" });
      }

      const { name, address, city, state, contact, email_id } = req.body;
      const image = req.file ? `/uploads/${req.file.filename}` : null;

      try {
        const db = await getDb();
        const [result] = await db.execute(
          "INSERT INTO schoolss (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)",
          [name, address, city, state, contact, image, email_id]
        );

        res.status(201).json({
          message: "School added successfully",
          insertedId: result.insertId,
        });
      } catch (error) {
        console.error("Database Error:", error); // Log exact error
        res.status(500).json({ error: "Failed to insert school into database" });
      }
    });
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).json({ error: `Method ${req.method} not allowed` });
  }
}
