import type { Request, Response } from "express";
import jwt from "jsonwebtoken";

import { prisma } from "../config/db.js";
import {
  type Class,
  Prisma,
  type Role,
  type Student,
  type User,
} from "../generated/prisma/client";
import { errorMessage } from "../lib/error.js";
import { hashPassword, matchPassword } from "../lib/user.js";

const userInclude = { student: { include: { class: true } } } as const;

type PopulatedUser = User & {
  student: (Student & { class: Class | null }) | null;
};

const toUserResponse = (user: PopulatedUser) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  studentId: user.studentId,
  student: user.student ?? null,
});

const generateToken = (id: string): string =>
  jwt.sign({ id }, process.env.JWT_SECRET!, {
    expiresIn: process.env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"],
  });

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }
    const user = await prisma.user.findUnique({
      where: { email: email.trim().toLowerCase() },
      include: userInclude,
    });
    if (!user || !(await matchPassword(password, user.password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    res.json({ token: generateToken(user.id), user: toUserResponse(user) });
  } catch (error) {
    res.status(500).json({ message: errorMessage(error) });
  }
};

export const register = async (req: Request, res: Response) => {
  try {
    const { role, name, email, password, rollNumber, batch } = req.body as {
      role?: Role;
      name?: string;
      email?: string;
      password?: string;
      rollNumber?: string;
      batch?: string;
    };
    if (role !== "teacher" && role !== "student") {
      return res.status(400).json({ message: "Choose teacher or student" });
    }

    const trimmedName = name?.trim() ?? "";
    const normalizedEmail = email?.trim().toLowerCase() ?? "";
    if (
      !trimmedName ||
      !normalizedEmail ||
      typeof password !== "string" ||
      password.length < 6
    ) {
      return res.status(400).json({
        message:
          "Name, email and a password of at least 6 characters are required",
      });
    }

    const normalizedRoll = rollNumber?.trim() ?? "";
    const normalizedBatch = batch?.trim() ?? "";
    if (role === "student" && (!normalizedRoll || !normalizedBatch)) {
      return res.status(400).json({
        message: "Roll number and batch are required for students",
      });
    }

    const emailTaken =
      (await prisma.user.findUnique({ where: { email: normalizedEmail } })) ||
      (await prisma.student.findUnique({ where: { email: normalizedEmail } }));
    if (emailTaken) {
      return res
        .status(409)
        .json({ message: "An account with this email already exists" });
    }

    const hashedPassword = await hashPassword(password);
    // Create the Student profile and its login together, so a failed login
    // can't leave an orphan student behind.
    const user = await prisma.$transaction(async (tx) => {
      let studentId: string | null = null;
      if (role === "student") {
        // Self-registered students join the first class whose batch matches.
        // If no class matches yet, they stay unassigned until a teacher enrolls them.
        const matchingClass = await tx.class.findFirst({
          where: { batch: { equals: normalizedBatch, mode: "insensitive" } },
          orderBy: { createdAt: "asc" },
        });
        const student = await tx.student.create({
          data: {
            name: trimmedName,
            email: normalizedEmail,
            rollNumber: normalizedRoll,
            batch: normalizedBatch,
            classId: matchingClass?.id ?? null,
          },
        });
        studentId = student.id;
      }

      return tx.user.create({
        data: {
          name: trimmedName,
          email: normalizedEmail,
          password: hashedPassword,
          role,
          studentId,
        },
        include: userInclude,
      });
    });
    res
      .status(201)
      .json({ token: generateToken(user.id), user: toUserResponse(user) });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return res
        .status(409)
        .json({ message: "An account with this email already exists" });
    }
    res.status(500).json({ message: errorMessage(error) });
  }
};

export const getMe = (req: Request, res: Response) => {
  res.json(req.user);
};

export const updateProfile = async (req: Request, res: Response) => {
  try {
    const { name, guardianPhone } = req.body;
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: userInclude,
    });
    if (!user) return res.status(404).json({ message: "User not found" });
    if (name) {
      await prisma.user.update({ where: { id: user.id }, data: { name } });
    }
    if (user.studentId && guardianPhone) {
      await prisma.student.update({
        where: { id: user.studentId },
        data: { guardianPhone },
      });
    }
    const updated = await prisma.user.findUnique({
      where: { id: user.id },
      include: userInclude,
    });
    res.json(toUserResponse(updated as PopulatedUser));
  } catch (error) {
    res.status(500).json({ message: errorMessage(error) });
  }
};

export const changePassword = async (req: Request, res: Response) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    if (!user || !(await matchPassword(currentPassword, user.password))) {
      return res.status(400).json({ message: "Current password is incorrect" });
    }
    if (!newPassword || newPassword.length < 6) {
      return res
        .status(400)
        .json({ message: "New password must be at least 6 characters" });
    }
    await prisma.user.update({
      where: { id: user.id },
      data: { password: await hashPassword(newPassword) },
    });
    res.json({ message: "Password changed successfully" });
  } catch (error) {
    res.status(500).json({ message: errorMessage(error) });
  }
};
