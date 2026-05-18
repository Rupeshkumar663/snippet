import React from 'react'
import {Label} from "@/components/ui/label"
import {Input} from "@/components/ui/input"
import { Textarea } from '@/components/ui/textarea'
import  {Button} from "@/components/ui/button";
const CreateSnippetpage=()=>{
  return (
    <div>
        <div>
          <Label>Title</Label> 
           <Input type="text" name="title" id="title"/>
       </div>
       <div>
       <Label>Code</Label> 
       <Textarea  name="code" id="code"/>
        <Button type="submit" className='my-4'>New</Button>
    </div>
    </div>
  )
}

export default CreateSnippetpage