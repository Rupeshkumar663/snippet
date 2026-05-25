import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";
import * as actions from "@/actions";
import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";

type SnipppetDetailsProps={
  params:Promise<{
    id:string;
  }>;
};

const SnippetDetailPage: React.FC<SnipppetDetailsProps> =
async ({ params }) => {

  const resolvedParams = await params;

  const id = parseInt(resolvedParams.id);

  await new Promise((r) => setTimeout(r, 2000));

  const snippet = await prisma.snippet.findUnique({
    where: {
      id,
    },
  });

  if (!snippet) {
    notFound();
  }

  const deleteSnippetActions=actions.deleteSnippet.bind(null,snippet.id);

  return (
    <div className="flex flex-col gap-5">

      <div className="flex items-center justify-between">

        <h1 className="font-bold text-xl">
          {snippet.title}
        </h1>

        <div className="flex items-center gap-2">

          <Link href={`/snippet/${snippet.id}/edit`}>
            <Button className="bg-black text-gray-200 rounded-xl">
              Edit
            </Button>
          </Link>

          <form action={deleteSnippetActions}>
            <Button
              variant={"destructive"}
              type="submit"
              className="bg-red-400 text-gray-200 rounded-xl"
            >
              Delete
            </Button>
          </form>

        </div>
      </div>

      <pre className="p-3 bg-black rounded text-gray-200 border-gray-200">
        <code>{snippet.code}</code>
      </pre>

    </div>
  );
};

export default SnippetDetailPage;

export const generateStaticParams = async () => {

  const snippets = await prisma.snippet.findMany();

  return snippets.map((snippet) => ({
    id: snippet.id.toString(),
  }));
};