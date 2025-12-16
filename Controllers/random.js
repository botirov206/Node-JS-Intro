import { names } from "../Utils/name_db.js";
import { randomInt } from "crypto";

export const randomStudent = async (req, res) => {
  try {
    const name = names[randomInt(names.length)];
    res.json({ name });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Tasodifiy talabani olishda xatolik yuz berdi." });
  }
};
