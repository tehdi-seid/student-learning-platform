import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { Student } from "@/data/mockData";

interface DashboardHeaderProps { student: Student }

export default function DashboardHeader({ student }: DashboardHeaderProps) {
  const firstName = student.name.split(" ")[0];
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Welcome back, {firstName}</h1>
        <p className="text-sm text-muted-foreground">Here is your learning progress for this week.</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-medium">{student.name}</p>
          <p className="text-xs text-muted-foreground">{student.email}</p>
        </div>
        <Avatar>
          <AvatarFallback>{student.initials}</AvatarFallback>
        </Avatar>
        <Badge variant="secondary" className="hidden sm:inline-flex">{student.track}</Badge>
      </div>
    </div>
  );
}
