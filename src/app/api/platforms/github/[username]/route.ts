import { NextRequest, NextResponse } from "next/server";
import { getDetails } from "@/modules/platforms/github/github.manager";

type RouteContext = {
  params: Promise<{
    username: string;
  }>;
};

export async function GET(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const { username } = await params;

    if (!username?.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "GitHub username is required",
          data: null,
        },
        { status: 400 }
      );
    }

    const yearParam = request.nextUrl.searchParams.get("year");
    const year = yearParam
      ? Number(yearParam)
      : new Date().getFullYear();

    if (
      !Number.isInteger(year) ||
      year < 2008 ||
      year > new Date().getFullYear()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid year provided",
          data: null,
        },
        { status: 400 }
      );
    }

    const data = await getDetails(username.trim(), year);

    return NextResponse.json({
      success: true,
      message: "GitHub recap generated successfully",
      data,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Failed to generate GitHub recap";

    const status = message === "GitHub user not found" ? 404 : 502;

    return NextResponse.json(
      {
        success: false,
        message,
        data: null,
      },
      { status }
    );
  }
}