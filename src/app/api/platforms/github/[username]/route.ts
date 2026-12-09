
import { NextRequest, NextResponse } from "next/server";

import { getDetails } from "@/modules/platforms/github/github.manager";
import { saveRecap } from "@/services/recap.service";
import { createGithubOgImage } from "@/utils/seo/github-og";
import { uploadOgImage } from "@/utils/storage/s3";

import type { GithubRecapData } from "@/types/github";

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

    const normalizedUsername = username.trim();

    // Generate GitHub statistics
    const data = await getDetails(normalizedUsername, year);

    // Save the generated recap
    const savedRecap = await saveRecap({
      platform: "github",
      username: normalizedUsername,
      year,
      data,
    });

    let ogImageUrl: string | null = null;

    // Generate and upload the OG image
    try {
      const imageResponse = await createGithubOgImage({
        username: normalizedUsername,
        year,
        data: data as GithubRecapData,
      });

      const imageBuffer = new Uint8Array(
        await imageResponse.arrayBuffer()
      );

      ogImageUrl = await uploadOgImage(
        savedRecap.recapId,
        imageBuffer
      );
    } catch (error) {
      console.error(
        `Failed to generate or upload OG image for recap ${savedRecap.recapId}:`,
        error
      );
    }

    return NextResponse.json({
      success: true,
      message: "GitHub recap generated successfully",
      data: {
        recapId: savedRecap.recapId,
        year,
        ogImageUrl,
        ...data,
      },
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
