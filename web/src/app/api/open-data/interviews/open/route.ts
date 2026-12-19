// みらい議会＠大泉町では本家のAI・オープンデータAPIを提供しない。
export async function GET(..._args: unknown[]) {
  return Response.json({ error: "not found" }, { status: 404 });
}
export async function POST(..._args: unknown[]) {
  return Response.json({ error: "not found" }, { status: 404 });
}
