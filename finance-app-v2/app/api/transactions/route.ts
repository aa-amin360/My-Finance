import { NextResponse } from "next/server";

import { auth } from "@/auth";

import { prisma } from "@/lib/prisma";

export async function POST(
  request: Request
) {
  try {
    const session = await auth();

    if (!session?.user?.email) {
      return NextResponse.json(
        {
          error: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const user =
      await prisma.user.findUnique({
        where: {
          email: session.user.email,
        },
      });

    if (!user) {
      return NextResponse.json(
        {
          error: "User not found",
        },
        {
          status: 404,
        }
      );
    }

    const body = await request.json();

    const {
      title,
      amount,
      type,
      categoryId,
      accountId,
      note,
    } = body;

    if (
      !title ||
      !amount ||
      !type ||
      !accountId
    ) {
      return NextResponse.json(
        {
          error:
            "Missing required fields",
        },
        {
          status: 400,
        }
      );
    }

    const transaction =
      await prisma.transaction.create({
        data: {
          userId: user.id,

          accountId:
            accountId || null,

          categoryId:
            categoryId || null,

          type,

          amount,

          note,

          title,

          editableUntil: new Date(
            Date.now() +
              15 * 60 * 1000
          ),

          occurredAt: new Date(),
        },
      });

    return NextResponse.json(
      {
        success: true,
        transaction,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        error:
          "Something went wrong",
      },
      {
        status: 500,
      }
    );
  }
}