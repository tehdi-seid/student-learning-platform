import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { EnrolledCourse } from "@/data/mockData";

type EnrolledCourseCardProps = Omit<EnrolledCourse, "id">;

export default function EnrolledCourseCard({ title, instructor, progress, completedLessons, totalLessons }: EnrolledCourseCardProps) {
  return (
    <div className="rounded-lg border p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-medium">{title}</h3>
          <p className="text-sm text-muted-foreground">{instructor}</p>
        </div>
        {progress === 100 ? <Badge>Completed</Badge> : <Badge variant="secondary">In progress</Badge>}
      </div>
      <Progress value={progress} className="mt-4" />
      <p className="mt-2 text-xs text-muted-foreground">
        {completedLessons} of {totalLessons} lessons · {progress}%
      </p>
    </div>
  );
}
