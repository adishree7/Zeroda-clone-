const { model } = require("mongoose");
const { HoldingsSchema } = require("../schemas/HoldingsSchema");

// Use a clear, pluralized model name for professionalism
const HoldingsModel = model("Holdings", HoldingsSchema);

module.exports = { HoldingsModel };
