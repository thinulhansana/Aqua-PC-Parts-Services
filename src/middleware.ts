import NextAuth from "next-auth";
import { NextRequest, NextResponse, type NextFetchEvent } from "next/server";
import { authConfig } from "@/auth.config";
import { getRuntimeSecret } from "@/lib/cf-env";
import { SITE_URL } from "@/lib/constants";

const { auth: authMiddleware } = NextAuth(async () => {
  const secret =
    (await getRuntimeSecret("AUTH_SECRET")) ??
    (await getRuntimeSecret("NEXTAUTH_SECRET"));

  return {
    ...authConfig,
    ...(secret ? { secret } : {}),
  };
});

type NextAuthRawMiddleware = (
  request: NextRequest,
  event: NextFetchEvent
) => Promise<Response | undefined>;

const CANONICAL_HOST = new URL(SITE_URL).hostname.toLowerCase();

function isPreviewDeploymentHost(rawHost: string | null): boolean {
  if (!rawHost) return false;
  const host = rawHost.split(":")[0].trim().toLowerCase();
  if (
    !host ||
    host === CANONICAL_HOST ||
    host === "localhost" ||
    host === "127.0.0.1"
  ) {
    return false;
  }
  return (
    host.endsWith(`.${CANONICAL_HOST}`) ||
    host.endsWith(".pages.dev") ||
    host.endsWith(".workers.dev")
  );
}

function isProtectedPath(pathname: string): boolean {
  return (
    pathname === "/account" ||
    pathname.startsWith("/account/") ||
    pathname === "/admin" ||
    pathname.startsWith("/admin/")
  );
}

function withPreviewNoIndex(
  response: Response | undefined,
  isPreviewHost: boolean
): Response {
  if (!isPreviewHost) {
    return response ?? NextResponse.next();
  }
  if (!response) {
    const nextRes = NextResponse.next();
    nextRes.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    return nextRes;
  }
  const headers = new Headers(response.headers);
  headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  return new NextResponse(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export async function middleware(request: NextRequest, event: NextFetchEvent) {
  const incomingHost =
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    request.nextUrl.hostname;
  const isPreviewHost = isPreviewDeploymentHost(incomingHost);

  if (!isProtectedPath(request.nextUrl.pathname)) {
    if (isPreviewHost) {
      const response = NextResponse.next();
      response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
      return response;
    }
    return NextResponse.next();
  }

  const runAuth = authMiddleware as unknown as NextAuthRawMiddleware;

  if (!request.headers.get("x-forwarded-proto")) {
    const headers = new Headers(request.headers);
    const proto = request.nextUrl.protocol.replace(":", "") || "https";
    headers.set("x-forwarded-proto", proto);
    const normalizedRequest = new NextRequest(request.url, { headers });
    return withPreviewNoIndex(
      await runAuth(normalizedRequest, event),
      isPreviewHost
    );
  }

  return withPreviewNoIndex(await runAuth(request, event), isPreviewHost);
}

export const config = {
  matcher: [
    "/((?!api/|_next/static/|_next/image/|favicon\\.ico|icon-.*\\.png|apple-touch-icon\\.png|site\\.webmanifest|logo\\.jpg|og-image\\.jpg|hero-studio-flagship\\.jpg|images/|marketing/|aqua-pc-parts/|meta-commerce-catalog\\.csv|BUILD_ID).*)",
  ],
};
