import { JobCardProps } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription} from "./ui/card";
import React from 'react'

const JobCard = ({title, company, location, requirments}: JobCardProps) => {
  return (
    <Card className="flex flex-col items-start w-[300px] mb-5 shadow-md duration-400 transition-transform hover:scale-110">
        <CardHeader className="w-full">
            <CardTitle>{title}</CardTitle>
            <CardDescription>{company}</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>{requirments}</CardDescription>
          <CardDescription>{location}</CardDescription>
        </CardContent>
        <CardFooter>
          <h1 className="text-indigo-600 text-start cursor-pointer">Show Details →</h1>
        </CardFooter>
    </Card>
  )
}

export default JobCard;