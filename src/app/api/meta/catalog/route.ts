import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { getCloudflareEnv } from "@/lib/cf-env";

export const dynamic = "force-dynamic";

const CSV_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "text/csv; charset=utf-8",
  "Content-Disposition": 'inline; filename="meta-commerce-catalog.csv"',
  "Cache-Control": "public, max-age=300",
};

const FALLBACK_SERVICES_CSV = [
  "id,title,description,availability,condition,price,link,image_link,brand,product_type",
  'srv-01-diagnostics,"Hardware Diagnostics & Board-Level PC Repair","Oscilloscope fault isolation, MOSFET/SMD rework, and thermal imaging diagnostics in Embilipitiya. Free inspection when repair proceeds.",in stock,new,4500.00 LKR,https://aquapcservices.pages.dev/services#srv-01,https://aquapcservices.pages.dev/logo.jpg,Aqua PC Solutions,PC Services > Diagnostics & Repair',
  'srv-02-custom-build,"Custom PC Build & Liquid Cooling Setup","Complete desktop assembly, AIO/liquid cooling leak testing, BIOS/OS setup, 24h stability verification, and 06-Month Testing Warranty.",in stock,new,8500.00 LKR,https://aquapcservices.pages.dev/services#srv-02,https://aquapcservices.pages.dev/logo.jpg,Aqua PC Solutions,PC Services > Custom PC Builds',
  'srv-03-thermal-overhaul,"Thermal Overhaul & Cooling Maintenance (Same-Day)","Deep dust clean, high-conductivity CPU/GPU thermal repaste, pad check, and fan curve calibration (-10C to -18C typical drop).",in stock,new,2500.00 LKR,https://aquapcservices.pages.dev/services#srv-03,https://aquapcservices.pages.dev/logo.jpg,Aqua PC Solutions,PC Services > Thermal Maintenance',
  'srv-04-bios-tuning,"BIOS, Memory & System Stability Optimization","Safe BIOS updates, XMP/EXPO profile tuning, micro-stutter troubleshooting, and 24h Prime95 & FurMark validation.",in stock,new,3500.00 LKR,https://aquapcservices.pages.dev/services#srv-04,https://aquapcservices.pages.dev/logo.jpg,Aqua PC Solutions,PC Services > System Tuning',
  'srv-install-upgrade,"Component Installation & Workshop Stress Test","Professional mounting for GPU, CPU, SSD, RAM, or PSU with BIOS check and thermal stability verification.",in stock,new,1500.00 LKR,https://aquapcservices.pages.dev/pricing,https://aquapcservices.pages.dev/logo.jpg,Aqua PC Solutions,PC Services > Component Installation',
].join("\n");

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CSV_HEADERS });
}

export async function GET(request: Request) {
  try {
    const localPaths = [
      path.join(process.cwd(), "public", "meta-commerce-catalog.csv"),
      path.join(process.cwd(), "meta-business-ai", "04-meta-commerce-catalog.csv"),
    ];

    for (const filePath of localPaths) {
      try {
        const csvText = await fs.readFile(filePath, "utf8");
        if (csvText.trim()) {
          return new NextResponse(csvText, { status: 200, headers: CSV_HEADERS });
        }
      } catch {
        // Try next path or Cloudflare ASSETS
      }
    }

    const env = await getCloudflareEnv();
    if (env?.ASSETS) {
      try {
        const assetUrl = new URL("/meta-commerce-catalog.csv", request.url);
        const assetRes = await env.ASSETS.fetch(new Request(assetUrl.toString()));
        if (assetRes.ok) {
          const csvText = await assetRes.text();
          if (csvText.trim()) {
            return new NextResponse(csvText, {
              status: 200,
              headers: CSV_HEADERS,
            });
          }
        }
      } catch {
        // Fallback below
      }
    }

    return new NextResponse(FALLBACK_SERVICES_CSV, {
      status: 200,
      headers: CSV_HEADERS,
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : "Failed to load Meta Commerce catalog CSV",
      },
      { status: 500 }
    );
  }
}

