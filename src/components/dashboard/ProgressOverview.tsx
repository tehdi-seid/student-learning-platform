import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { DayHours, EnrolledCourse } from "@/data/mockData";

interface ProgressOverviewProps { courses: EnrolledCourse[]; weeklyHours: DayHours[] }

export default function ProgressOverview({ courses, weeklyHours }: ProgressOverviewProps) {
  const overall = Math.round(courses.reduce((sum, c) => sum + c.progress, 0) / courses.length);
  const maxHours = Math.max(...weeklyHours.map((d) => d.hours), 1);
  const totalHours = weeklyHours.reduce((sum, d) => sum + d.hours, 0);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader><CardTitle>Overall progress</CardTitle></CardHeader>
        <CardContent>
          <p className="text-4xl font-bold">{overall}%</p>
          <p className="mb-6 text-sm text-muted-foreground">Average across {courses.length} courses</p>
          <div className="space-y-4">
            {courses.map((course) => (
              <div key={course.id}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{course.title}</span>
                  <span className="text-muted-foreground">{course.progress}%</span>
                </div>
                <Progress value={course.progress} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Hours learned this week</CardTitle></CardHeader>
        <CardContent>
          <p className="text-4xl font-bold">{totalHours}h</p>
          <p className="mb-6 text-sm text-muted-foreground">Daily study time</p>
          <div className="flex h-40 items-end gap-2">
            {weeklyHours.map((d) => (
              <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex w-full flex-1 items-end">
                  <div className="w-full rounded-t bg-primary" style={{ height: `${(d.hours / maxHours) * 100}%` }} />
                </div>
                <span className="text-xs text-muted-foreground">{d.day}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
