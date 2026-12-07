
import { NextRequest, NextResponse } from "next/server";

import { findRecapById } from "@/repositories/recap.repository";

interface RouteContext {
  params: Promise<{
    recapId: string;
  }>;
}

export async function GET(
  _request: NextRequest,
  { params }: RouteContext
) {
  try {
    const { recapId } = await params;

    if (!recapId?.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "Recap ID is required.",
        },
        { status: 400 }
      );
    }

    const recap = await findRecapById(recapId);

    if (!recap) {
      return NextResponse.json(
        {
          success: false,
          message: "Recap not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Recap fetched successfully.",
      data: {
        recapId: recap.recapId,
        platform: recap.platform,
        username: recap.username,
        year: recap.year,
        createdAt: recap.createdAt,
        ...recap.data,
      },
    });
  } catch (error) {
    console.error("Error fetching recap:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch recap.",
      },
      { status: 500 }
    );
  }
}
