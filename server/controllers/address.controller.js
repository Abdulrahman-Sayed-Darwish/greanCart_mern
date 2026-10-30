import Address from "../models/Address.js";
// api/address/add
export const addAddress = async (req, res) => {
  try {
    const { userId, address } = req.body;
    await Address.create({ ...address, userId });
    res.status(201).json({ success: true, message: "Address Added" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// api/address/get
export const getAddress = async (req, res) => {
  try {
    const { userId } = req.body;
    const addresses = await Address.find({ userId }).lean();
    res.json({ success: true, addresses });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
