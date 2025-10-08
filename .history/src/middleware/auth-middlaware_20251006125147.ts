import {verifyToken} from '@clerk/backend'
import type { NextFunction } from 'express';
import type { StructuredType } from 'typescript';


export async function authMiddleware(req: Request, res: Response, next: NextFunction) {
    try {
        const authHeader = req.headers.authorization as string | undefined;
    }
    
}