
    const express = require("express");
    const router = express.Router();

    router.use("/auth", require("./auth.routes"));

    router.get("/hello", (req, res) => {
        res.json({ message: "Hello from the API!" });
    });

    module.exports = router;
    
    