import connectDB from "@/app/lib/mongodb";

export async function GET() {
  try {
    await connectDB();

    return Response.json({
      success: true,
      message: "Recaply API is healthy",
      services: {
        api: "operational",
        database: "connected",
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Health check failed:", error);

    return Response.json(
      {
        success: false,
        message: "Recaply API is experiencing issues",
        services: {
          api: "operational",
          database: "disconnected",
        },
        timestamp: new Date().toISOString(),
      },
      { status: 503 }
    );
  }
}
