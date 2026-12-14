import { getPlayerAccount } from "@/lib/account";

type Context = { params: Promise<{ name: string }> };

export async function GET(_request: Request, { params }: Context) {
  const { name } = await params;
  const result = await getPlayerAccount(name);

  switch (result.status) {
    case "found":
      return Response.json(result.data);
    case "missing":
      return Response.json({ error: "No account" }, { status: 404 });
    case "unavailable":
      return Response.json({ error: "Account unavailable" }, { status: 502 });
  }
}
