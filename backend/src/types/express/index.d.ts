import { HydratedDocument } from "mongoose";

declare global {
  namespace Express {
    interface Request {
      user: HydratedDocument<{
        handle: string;
        name: string;
        email: string;
        password: string;
        description: string;
        image: string;
      }>;
    }
  }
}
