// import Seller from '../models/Seller.js';

// // @desc    Get all sellers
// // @route   GET /api/sellers
// export const getSellers = async (req, res) => {
//     try {
//         const sellers = await Seller.find().sort({ createdAt: -1 });
        
//         // Map _id to id for frontend consistency
//         const formattedSellers = sellers.map(seller => ({
//             id: seller._id,
//             ...seller._doc
//         }));

//         res.json(formattedSellers);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };

// // @desc    Add new seller
// // @route   POST /api/sellers
// export const createSeller = async (req, res) => {
//     try {
//         const seller = await Seller.create(req.body);
//         res.status(201).json({
//             id: seller._id,
//             ...seller._doc
//         });
//     } catch (error) {
//         res.status(400).json({ message: error.message });
//     }
// };

// // @desc    Update seller
// // @route   PUT /api/sellers/:id
// export const updateSeller = async (req, res) => {
//     try {
//         const seller = await Seller.findByIdAndUpdate(req.params.id, req.body, { new: true });
//         if(!seller) return res.status(404).json({ message: "Seller not found" });
        
//         res.json({
//             id: seller._id,
//             ...seller._doc
//         });
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };

// // @desc    Delete seller
// // @route   DELETE /api/sellers/:id
// export const deleteSeller = async (req, res) => {
//     try {
//         const seller = await Seller.findByIdAndDelete(req.params.id);
//         if(!seller) return res.status(404).json({ message: "Seller not found" });

//         res.json({ message: 'Seller removed' });
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };



import Seller from '../models/Seller.js';

// @desc    Get all sellers
// (No changes needed here, it's already good)
export const getSellers = async (req, res) => {
    try {
        const sellers = await Seller.find().sort({ createdAt: -1 });
        const formattedSellers = sellers.map(seller => ({ id: seller._id, ...seller._doc }));
        res.json(formattedSellers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add new seller
// @route   POST /api/sellers
export const createSeller = async (req, res) => {
    try {
        // --- CHANGE: Destructure fields from req.body for clarity and security ---
        const { name, companyName, phone, image } = req.body;

        // Check if required fields are present
        if (!name) {
            return res.status(400).json({ message: 'Seller name is required' });
        }

        const seller = await Seller.create({
            name,
            companyName,
            phone,
            image // This will save the image URL sent from the frontend
        });

        res.status(201).json({ id: seller._id, ...seller._doc });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update seller
// @route   PUT /api/sellers/:id
export const updateSeller = async (req, res) => {
    try {
        // --- CHANGE: Destructure fields to be updated ---
        const { name, companyName, phone, image } = req.body;

        const seller = await Seller.findById(req.params.id);
        if (!seller) {
            return res.status(404).json({ message: "Seller not found" });
        }

        // Update fields if they were provided in the request
        seller.name = name || seller.name;
        seller.companyName = companyName || seller.companyName;
        seller.phone = phone || seller.phone;
        // Allow setting image to an empty string to remove it
        if (image !== undefined) {
             seller.image = image;
        }

        const updatedSeller = await seller.save();

        res.json({ id: updatedSeller._id, ...updatedSeller._doc });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// @desc    Delete seller
// (No changes needed here)
export const deleteSeller = async (req, res) => {
    try {
        const seller = await Seller.findByIdAndDelete(req.params.id);
        if(!seller) return res.status(404).json({ message: "Seller not found" });
        res.json({ message: 'Seller removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};