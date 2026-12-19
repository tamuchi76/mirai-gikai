export async function GET(..._args: unknown[]) {
  return Response.json({ error: "not found" }, { status: 404 });
}
