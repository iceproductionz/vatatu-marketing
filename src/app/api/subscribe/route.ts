import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

interface AmplifyOutputs {
  data?: {
    url?: string;
    api_key?: string;
  };
}

interface GraphQLResponse {
  data?: {
    createNewsletterSubscriber?: {
      email?: string;
    } | null;
  };
  errors?: Array<{
    message?: string;
    errorType?: string;
  }>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CREATE_SUBSCRIBER_MUTATION = `
  mutation CreateNewsletterSubscriber($input: CreateNewsletterSubscriberInput!) {
    createNewsletterSubscriber(input: $input) {
      email
    }
  }
`;

async function getAmplifyDataConfig(): Promise<{ url: string; apiKey: string } | null> {
  const envUrl = process.env.AMPLIFY_DATA_URL;
  const envApiKey = process.env.AMPLIFY_DATA_API_KEY;
  if (envUrl && envApiKey) {
    return { url: envUrl, apiKey: envApiKey };
  }

  try {
    const outputsPath = path.join(process.cwd(), "amplify_outputs.json");
    const raw = await readFile(outputsPath, "utf8");
    const parsed = JSON.parse(raw) as AmplifyOutputs;
    if (parsed.data?.url && parsed.data?.api_key) {
      return { url: parsed.data.url, apiKey: parsed.data.api_key };
    }
  } catch {
    return null;
  }

  return null;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const rawEmail =
    typeof body === "object" && body !== null && "email" in body
      ? (body as { email?: unknown }).email
      : undefined;

  const email = typeof rawEmail === "string" ? rawEmail.trim().toLowerCase() : "";

  if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const config = await getAmplifyDataConfig();
  if (!config) {
    return NextResponse.json(
      {
        error:
          "Sign-ups are not connected in this environment yet. Deploy with Amplify or run npx ampx sandbox.",
      },
      { status: 503 }
    );
  }

  try {
    const response = await fetch(config.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": config.apiKey,
      },
      body: JSON.stringify({
        query: CREATE_SUBSCRIBER_MUTATION,
        variables: { input: { email } },
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Could not save your email right now. Please try again later." },
        { status: 502 }
      );
    }

    const result = (await response.json()) as GraphQLResponse;

    if (result.errors && result.errors.length > 0) {
      const isDuplicate = result.errors.some(
        (err) =>
          err.errorType === "DynamoDB:ConditionalCheckFailedException" ||
          err.message?.includes("ConditionalCheckFailed")
      );

      if (isDuplicate) {
        return NextResponse.json(
          { ok: true, message: "Thanks. You are on the update list." },
          { status: 200 }
        );
      }

      return NextResponse.json(
        { error: "Could not save your email right now. Please try again later." },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { ok: true, message: "Thanks. You are on the update list." },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Could not reach the sign-up service. Please try again later." },
      { status: 502 }
    );
  }
}
