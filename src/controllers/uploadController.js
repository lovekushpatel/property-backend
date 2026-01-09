// import cloudinary from '../config/cloudinary.js';

// const uploadToCloudinary = (buffer) => {
//   return new Promise((resolve, reject) => {
//     const uploadStream = cloudinary.uploader.upload_stream(
//       {
//         folder: 'propertyflow_uploads',
//         resource_type: 'auto',
//       },
//       (error, result) => {
//         if (error) return reject(error);
//         resolve(result);
//       }
//     );
//     uploadStream.end(buffer);
//   });
// };

// export const uploadImage = async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ message: 'No file uploaded' });
//     }

//     const result = await uploadToCloudinary(req.file.buffer);

//     res.json({
//       url: result.secure_url,
//       public_id: result.public_id,
//       message: 'Image uploaded successfully'
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'Image upload failed' });
//   }
// };


import cloudinary from '../config/cloudinary.js';

const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { folder: 'propertyflow_uploads', resource_type: 'auto' },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    uploadStream.end(buffer);
  });
};

// Renamed function to reflect it handles multiple images
export const uploadImages = async (req, res) => {
  try {
    // 1. Check for `req.files` (plural) instead of `req.file`
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'No files uploaded' });
    }

    // 2. Create an array of upload promises
    // We map over each file in the `req.files` array and start an upload for it.
    const uploadPromises = req.files.map(file => uploadToCloudinary(file.buffer));

    // 3. Wait for all uploads to complete in parallel
    // `Promise.all` is very efficient. It runs all promises at the same time.
    const results = await Promise.all(uploadPromises);

    // 4. Extract the secure URLs from the results
    const imageUrls = results.map(result => result.secure_url);

    // 5. Send back an array of URLs in the response
    res.json({
      urls: imageUrls, // The key is now 'urls' (plural)
      message: `${imageUrls.length} images uploaded successfully`
    });

  } catch (error) {
    console.error("Error uploading images to Cloudinary:", error);
    res.status(500).json({ message: 'Image upload failed' });
  }
};  