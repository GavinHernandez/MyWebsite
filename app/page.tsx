import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Terminal, Mail, Code2, Cpu, Database } from "lucide-react"

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col items-center p-8 md:p-24 bg-background text-foreground">
      {/* Header / Intro Section */}
      <section className="max-w-4xl w-full space-y-4 mb-12">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Gavin Hernandez</h1>
            <p className="text-xl text-muted-foreground mt-2">
              Software Engineering Student @ University of Arizona
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" title="GitHub">
              <Terminal className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon" title="Email">
              <Mail className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          <Badge variant="secondary">Java</Badge>
          <Badge variant="secondary">Spring Boot</Badge>
          <Badge variant="secondary">C++</Badge>
          <Badge variant="secondary">Verilog</Badge>
          <Badge variant="secondary">Cloud Computing</Badge>
        </div>
      </section>

      {/* Academic Highlights */}
      <section className="max-w-4xl w-full mb-12">
        <h2 className="text-2xl font-semibold mb-6 border-b pb-2">Academic & Experience</h2>
        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Education</CardTitle>
              <CardDescription>University of Arizona, College of Engineering</CardDescription>
            </CardHeader>
            <CardContent className="text-sm">
              <p><strong>B.S. Software Engineering</strong> | Expected Graduation May 2027</p>
              <p>Current GPA: 3.4 (Junior Standing)</p>
              <div className="mt-4 flex flex-wrap gap-1">
                <span className="font-medium">Relevant Coursework:</span>
                <span className="text-muted-foreground">Algorithms & Data Structures, Software Security, Cloud Computing, SDLC, Database Design</span>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Residential Assistant</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                Primary point of contact for 30+ residents; fostering community and managing safety compliance at UA Housing.
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Front Desk Assistant</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                Managing daily operations, package logs, and key distribution for high-traffic facilities.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Technical Projects Section */}
      <section className="max-w-4xl w-full mb-12">
        <h2 className="text-2xl font-semibold mb-6 border-b pb-2">Technical Projects</h2>
        <div className="grid gap-6">

          {/* Project 1: Contest Management */}
          <div className="flex gap-4 items-start">
            <div className="mt-1 bg-primary/10 p-2 rounded-lg text-primary">
              <Database className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-mono">Contest Management Web App</h3>
              <p className="text-muted-foreground text-sm mb-2">Java, Spring Boot, JPA/Hibernate, REST API, SQL</p>
              <p className="text-sm leading-relaxed">
                Developed a RESTful backend to manage contests and teams, modeling relational data with JPA/Hibernate and applying SDLC principles.
              </p>
            </div>
          </div>

          {/* Project 2: FPGA Vending Machine */}
          <div className="flex gap-4 items-start">
            <div className="mt-1 bg-primary/10 p-2 rounded-lg text-primary">
              <Cpu className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-mono">Vending Machine FPGA Implementation</h3>
              <p className="text-muted-foreground text-sm mb-2">Verilog, Vivado, Basys3 FPGA</p>
              <p className="text-sm leading-relaxed">
                Designed a finite state machine (FSM) to process currency and return change, successfully synthesized and deployed on physical hardware.
              </p>
            </div>
          </div>

          {/* Project 3: Kiosk Simulation */}
          <div className="flex gap-4 items-start">
            <div className="mt-1 bg-primary/10 p-2 rounded-lg text-primary">
              <Code2 className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-mono">Self-Pay Kiosk Simulation</h3>
              <p className="text-muted-foreground text-sm mb-2">Java, Object-Oriented Design, Algorithms</p>
              <p className="text-sm leading-relaxed">
                Applied object-oriented principles to model transaction flows, tracking running totals and accurate state management.
              </p>
            </div>
          </div>

        </div>
      </section>

      <footer className="mt-auto text-xs text-muted-foreground pt-10">
        Built with Next.js and shadcn/ui • Gavin Hernandez 2026
      </footer>
    </div>
  )
}