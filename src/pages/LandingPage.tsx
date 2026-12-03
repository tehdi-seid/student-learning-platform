import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import SectionHeading from "@/components/landing/SectionHeading";
import FeatureCard from "@/components/landing/FeatureCard";
import CourseCard from "@/components/landing/CourseCard";
import TestimonialCard from "@/components/landing/TestimonialCard";
import Footer from "@/components/landing/Footer";
import { navLinks, features, popularCourses, testimonials, footerColumns } from "@/data/mockData";

const BRAND = "LearnHub";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar brand={BRAND} links={navLinks} />
      <main>
        <HeroSection
          badge="New courses every month"
          title="Learn in-demand tech skills at your own pace"
          description="Structured courses, clear progress tracking and a supportive community to help you go from beginner to job-ready."
          primaryCta="Get Started"
          secondaryCta="Browse courses"
        />

        <section id="features" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionHeading title="Everything you need to learn" description="Tools that keep you focused and moving forward." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <FeatureCard key={feature.id} title={feature.title} description={feature.description} icon={feature.icon} />
            ))}
          </div>
        </section>

        <section id="courses" className="border-y bg-muted/40">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <SectionHeading title="Popular courses" description="Start with the courses our students enroll in most." />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {popularCourses.map(({ id, ...course }) => (
                <CourseCard key={id} {...course} />
              ))}
            </div>
          </div>
        </section>

        <section id="testimonials" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionHeading title="Loved by students" description="Hear from learners who reached their goals." />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map(({ id, ...testimonial }) => (
              <TestimonialCard key={id} {...testimonial} />
            ))}
          </div>
        </section>
      </main>
      <Footer brand={BRAND} tagline="Practical, project-based learning for the next generation of developers." columns={footerColumns} />
    </div>
  );
}
