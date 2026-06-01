"use client"
import React, { useActionState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import *as actions from "@/actions"

const CreateSnippetpage=()=>{
  /*const createsnippet=async(FormData:FormData)=>{
      "use server"
     const title=FormData.get("title") as string
     const code=FormData.get("code") as string
     const snippet=await prisma.snippet.create({
      data:{
        title,
        code
      }
   });
   console.log("created snippet",snippet)
   redirect("/")
  }*/
   const [formStateData,xyz]=useActionState(actions.createSnippet,{message:""})
  return (
    <form action={xyz}>
      <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-2xl border rounded-2xl p-6 shadow-md space-y-6">
        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input type="text" name="title" id="title" placeholder="Enter snippet title" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="code">Code</Label>
          <Textarea name="code"  id="code"  placeholder="Write your code here..."  className="min-h-[200px]" />
        </div>
        {formStateData.message && <div className="p-2 bg-red-300 border-2 border-red-600 mt-2">{formStateData?.message}</div>}
        <Button type="submit" className="w-full bg-black text-white rounded-xl">New</Button>
      </div>
    </div>
    </form>
  );
};

export default CreateSnippetpage;