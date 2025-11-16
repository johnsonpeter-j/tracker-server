import { verifyToken } from '../utils/token.js';
import { assert, isNonEmptyString } from '../utils/validators.js';

export const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || '';
    assert(isNonEmptyString(authHeader), 'Authorization header missing', 401);

    const [scheme, token] = authHeader.split(' ');
    assert(scheme === 'Bearer' && isNonEmptyString(token), 'Invalid authorization header format', 401);

    const decoded = verifyToken(token);
    assert(decoded?.userId, 'Invalid token payload', 401);

    req.userId = decoded.userId;
    req.body = {
      ...req.body,
      userId: decoded.userId
    };

    return next();
  } catch (error) {
    return res.status(error.statusCode || 401).json({
      message: error.message || 'Unauthorized'
    });
  }
};

export default {
  authenticate
};





