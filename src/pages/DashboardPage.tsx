import Sidebar from "@/components/dashboard/Sidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatCard from "@/components/dashboard/StatCard";
import SectionTitle from "@/components/dashboard/SectionTitle";
import EnrolledCourseCard from "@/components/dashboard/EnrolledCourseCard";
import ActivityItem from "@/components/dashboard/ActivityItem";
import LessonCard from "@/components/dashboard/LessonCard";
import { Card, CardContent } from "@/components/ui/card";
import {
  student, sidebarItems, stats, enrolledCourses, activities, upcomingLessons,
} from "@/data/mockData";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-muted/30 text-foreground">
      <Sidebar brand="LearnHub" items={sidebarItems} />
      <main className="space-y-10 p-4 sm:p-6 lg:ml-64 lg:p-8">
        <section id="overview" className="scroll-mt-6 space-y-6">
          <DashboardHeader student={student} />
          <div className="grid gap-4 sm:grid-cols-3">
            {stats.map(({ id, ...stat }) => (
              <StatCard key={id} {...stat} />
            ))}
          </div>
        </section>

        <section>
          <SectionTitle id="my-courses" title="My courses" description="Your enrolled courses and progress." />
          <div className="grid gap-4 md:grid-cols-2">
            {enrolledCourses.map(({ id, ...course }) => (
              <EnrolledCourseCard key={id} {...course} />
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div>
            <SectionTitle id="activity" title="Recent activity" description="Your latest learning activities." />
            <Card>
              <CardContent className="space-y-4 pt-6">
                {activities.map(({ id, ...activity }) => (
                  <ActivityItem key={id} {...activity} />
                ))}
              </CardContent>
            </Card>
          </div>
          <div>
            <SectionTitle id="upcoming" title="Upcoming lessons" description="Scheduled for the coming days." />
            <Card>
              <CardContent className="space-y-3 pt-6">
                {upcomingLessons.map(({ id, ...lesson }) => (
                  <LessonCard key={id} {...lesson} />
                ))}
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
}
