import { Button } from "@/components/ui/button";
import prisma from "@/lib/prisma";
import Link from "next/link";

//export const dynamic="force-dynamic"//Disable Caching
export const revalidate=0;//Disable Caching
export default async function Home() {
  const snippets = await prisma.snippet.findMany();
  return (
    <div className="min-h-screen px-6 py-8">
      <h1 className="text-4xl font-bold mb-8">Home</h1>
      <div className="max-w-4xl mx-auto border rounded-2xl p-6 shadow-md">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">Snippets</h2>
          <Link href="/snippet/new"> <Button className="bg-black text-white rounded-xl">New</Button></Link>
        </div>
      </div>
      {snippets.map((snippet)=>(
        <div key={snippet.id} className="flex items-center justify-between bg-gray-200 p-2 rounded-md my-2">
          <h1>{snippet.title}</h1>
          <Link href={`/snippet/${snippet.id}`}>
            <Button variant={'link'}>View</Button>
          </Link>
        </div>
      ))}
    </div>
  );
}