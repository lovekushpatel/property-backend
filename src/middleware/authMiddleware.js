// import jwt from 'jsonwebtoken';
// import User from '../models/User.js';

// export const protect = async (req, res, next) => {
//   let token;

//   if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
//     try {
//       // Get token from header
//       token = req.headers.authorization.split(' ')[1];

//       // Verify token
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);

//       // Get user from the token
//       req.user = await User.findById(decoded.id).select('-password');

//       next();
//     } catch (error) {
//       console.error(error);
//       res.status(401).json({ message: 'Not authorized, token failed' });
//     }
//   }

//   if (!token) {
//     res.status(401).json({ message: 'Not authorized, no token' });
//   }
// };

// export const adminOnly = (req, res, next) => {
//   if (req.user && (req.user.role === 'superadmin' || req.user.role === 'subadmin')) {
//     next();
//   } else {
//     res.status(403).json({ message: 'Not authorized as admin' });
//   }
// };

// export const checkPermission = (requiredPermission) => {
//   return (req, res, next) => {
//     // Superadmin has all permissions
//     if (req.user.role === 'superadmin') {
//       return next();
//     }

//     // Check if subadmin has the specific permission
//     if (req.user.role === 'subadmin' && req.user.permissions.includes(requiredPermission)) {
//       return next();
//     }

//     res.status(403).json({ message: `Access denied. Requires '${requiredPermission}' permission.` });
//   };
// };


import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
      next();
    } catch (error) {
      console.error(error);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }
  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

export const adminOnly = (req, res, next) => {
  if (req.user && (req.user.role === 'superadmin' || req.user.role === 'subadmin')) {
    next();
  } else {
    res.status(403).json({ message: 'Not authorized as admin' });
  }
};

export const checkPermission = (requiredPermission) => {
  return (req, res, next) => {
    if (req.user.role === 'superadmin') return next();
    if (req.user.role === 'subadmin' && req.user.permissions.includes(requiredPermission)) return next();
    res.status(403).json({ message: `Access denied. Requires '${requiredPermission}' permission.` });
  };
};

// ✅ [NEW CODE] - इसे फाइल के सबसे नीचे जोड़ें
export const optionalAuth = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
    } catch (error) {
      // अगर टोकन गलत है तो भी एरर मत दो, बस गेस्ट मान लो
      console.error("Optional Auth Error: Token invalid, proceeding as guest.");
    }
  }
  next();
};