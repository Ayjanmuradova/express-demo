import { Request, Response, NextFunction } from 'express';
import { UserSchemav1, UserSchemav2 } from './validation';

//GET /v1/users
const getV1Users = async (req:Request, res: Response, next: NextFunction): Promise<void> => {
 try {
    const users=[
      {id: 1, username: 'john', email: 'john@example.com'},
      {id: 2, username: 'jane', email: 'jane@example.com'}
    ];
     res.status(200).json(users)
  } catch (error) {
    next(error)
  }
};
//POST /v1/users
const createV1User = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed= UserSchemav1.safeParse(req.body)
    if (!parsed.success) {
      res.status(400).json({ errors: parsed.error.flatten().fieldErrors });
      return;
    }
    res.status(201).json({
      ...parsed.data,
      createdAt: new Date().toISOString()
    });
  } catch (error) {
    next(error)
  }
};
 //POST /v2/users 
const createV2User = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed= UserSchemav2.safeParse(req.body)
    if (!parsed.success) {
      res.status(400).json({ errors: parsed.error.flatten().fieldErrors });
      return;
    }
    res.status(201).json({
      ...parsed.data,
      createdAt: new Date().toISOString()
    });
  } catch (error) {
    next(error)
  }
};
export default {
  getV1Users,
  createV1User,
  createV2User
}
