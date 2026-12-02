import { getPlayerModel } from "@/lib/playerModel";

type Context = { params: Promise<{ name: string }> };

export async function GET(_request: Request, { params }: Context) {
  const { name } = await params;
  const result = await getPlayerModel(name);

  switch (result.status) {
    case "found":
      return new Response(result.data, {
        headers: { "Content-Type": "model/gltf-binary" },
      });
    case "missing":
      return Response.json({ error: "No character model" }, { status: 404 });
    case "unavailable":
      return Response.json({ error: "Model unavailable" }, { status: 502 });
  }
}
