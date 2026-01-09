import multer from 'multer';

// फाइल को Memory (RAM) में स्टोर करें, Disk पर नहीं (Faster)
const storage = multer.memoryStorage();

// फाइल फिल्टर (सिर्फ इमेजेस अलाउड)
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image')) {
    cb(null, true);
  } else {
    cb(new Error('Not an image! Please upload only images.'), false);
  }
};

export const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 50 * 1024 * 1024 } 
});