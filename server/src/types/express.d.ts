import { IUserDocument } from '../domain/models/User';

declare global {
  namespace Express {
    interface User extends IUserDocument {
      id?: string;
      _id: any;
    }
    interface Request {
      user?: User;
    }
  }
}

declare module 'express-serve-static-core' {
  interface Request {
    user?: any;
  }
}

declare module 'express' {
  interface Request {
    user?: any;
  }
}
