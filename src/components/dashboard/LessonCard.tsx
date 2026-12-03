import { CalendarDays, Clock } from "lucide-react";
import type { Lesson } from "@/data/mockData";

type LessonCardProps = Omit<Lesson, "id">;

export default function LessonCard({
  title,
  course,
  date,
  time,
  duration,
}: LessonCardProps) {
  return (
    <div className="rounded-lg border p-3">
      <p className="text-sm font-medium">{title}</p>
      <p className="text-xs text-muted-foreground">{course}</p>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <CalendarDays className="h-3.5 w-3.5" />
          {date}, {time}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          {duration}
        </span>
      </div>
    </div>
  );
}
