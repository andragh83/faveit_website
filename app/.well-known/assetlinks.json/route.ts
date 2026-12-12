export function GET() {
  const fingerprints = (process.env.ANDROID_APP_SHA256_FINGERPRINTS ?? "")
    .split(",").map((value) => value.trim()).filter(Boolean);
  if (!fingerprints.length || fingerprints.some((value) => !/^([0-9a-f]{2}:){31}[0-9a-f]{2}$/i.test(value))) {
    return Response.json({ error: "Android App Links signing fingerprints are not configured" }, { status: 503 });
  }
  return Response.json([{
    relation: ["delegate_permission/common.handle_all_urls"],
    target: { namespace: "android_app", package_name: "com.faveitapp", sha256_cert_fingerprints: fingerprints },
  }]);
}
