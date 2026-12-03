import { Clock, Star, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { Course } from "@/data/mockData";

type CourseCardProps = Omit<Course, "id">;

export default function CourseCard({ title, instructor, category, level, lessons, hours, rating }: CourseCardProps) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex items-center justify-between">
          <Badge>{category}</Badge>
          <span className="flex items-center gap-1 text-sm text-muted-foreground">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            {rating}
          </span>
        </div>
        <CardTitle className="pt-2 text-lg">{title}</CardTitle>
        <p className="text-sm text-muted-foreground">by {instructor}</p>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1"><BookOpen className="h-4 w-4" />{lessons} lessons</span>
          <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{hours} hours</span>
        </div>
        <Badge variant="outline" className="mt-4">{level}</Badge>
      </CardContent>
      <CardFooter>
        <Button variant="outline" className="w-full">View course</Button>
      </CardFooter>
    </Card>
  );
}
