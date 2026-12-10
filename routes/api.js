const express = require("express");
const router = express.Router();

const { getJoke } = require("../apis.js");

router.get("/joke", async (request, response) => {
   const joke = await getJoke();
   response.json({ joke });
});

router.use((request, response) => {
   response.status(404).json({ error: "Resource Not Found (in api router)" });
});

module.exports = router;
