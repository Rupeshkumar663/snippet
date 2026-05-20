import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  
  return (
    <div className="min-h-screen px-6 py-8">
      <h1 className="text-4xl font-bold mb-8">Home</h1>
      <div className="max-w-4xl mx-auto border rounded-2xl p-6 shadow-md">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">Snippets</h2>
          <Link href="/snippet/new"> <Button className="bg-black text-white rounded-xl">New</Button></Link>
        </div>
      </div>
    </div>
  );
}