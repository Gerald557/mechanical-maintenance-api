import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';

// Controller handler to create a new user record
export const createUser = async (req: Request, res: Response) => {
  try {
    const { email, name, password, role } = req.body;

    // Fail early if crucial payload fields are missing
    if (!email || !password || !name) {
      res.status(400).json({ error: "Email, password, and name are required." });
      return;
    }

    // Attempt database insertion
    const newUser = await prisma.user.create({
      data: {
        email,
        name,
        password, // In a production application, you should hash this (e.g. bcrypt) before writing to DB
        role
      }
    });

    // Exclude password hash from the client response for security purposes
    const { password: _, ...userResponse } = newUser;

    res.status(201).json(userResponse);
  } catch (error: any) {
    // P2002 is Prisma's unique constraint violation error code (triggers on duplicate emails)
    if (error.code === 'P2002') {
       res.status(400).json({ error: "A user with this email address already exists." });
       return;
    }
    res.status(500).json({ error: error.message || "An unexpected error occurred." });
  }
};

// Controller handler to retrieve all user records
export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true
      }
    });
    res.status(200).json(users);
  } catch (error: any) {
    res.status(500).json({ error: error.message || "An unexpected error occurred." });
  }
};