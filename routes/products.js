
const express = require("express");
const router = express.Router();
const supabase = require("../config/supabase");

// GET all active products
router.get("/", async (req, res) => {
    try {
        const { data, error } = await supabase
            .from("products")
            .select("*")
            .eq("active", true)
            .order("name", { ascending: true });

        if (error) {
            console.error("Supabase error:", error);
            return res.status(500).json({
                message: "Failed to retrieve products"
            });
        }

        res.status(200).json(data);

    } catch (error) {
        console.error("Server error:", error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
});

module.exports = router;
