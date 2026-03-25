import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 p-6">
      {/* Hero Section */}
      <section className="text-center py-16">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold"
        >
          Hi, I'm Peter 👋
        </motion.h1>
        <p className="mt-4 text-lg">Full Stack Developer</p>
        <div className="mt-6">
          <Button>View My Work</Button>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-12">
        <h2 className="text-2xl font-semibold text-center mb-8">Projects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="rounded-2xl shadow">
            <CardContent className="p-4">
              <h3 className="text-xl font-bold">Loan Savings App</h3>
              <p className="mt-2 text-sm">
                Built with Node.js, MongoDB. Includes authentication and email verification.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow">
            <CardContent className="p-4">
              <h3 className="text-xl font-bold">Auth System</h3>
              <p className="mt-2 text-sm">
                Secure login system using JWT and Nodemailer.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow">
            <CardContent className="p-4">
              <h3 className="text-xl font-bold">REST API</h3>
              <p className="mt-2 text-sm">
                Scalable backend API with Express and MongoDB.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-12">
        <h2 className="text-2xl font-semibold text-center mb-8">Skills</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {["JavaScript", "React", "Node.js", "MongoDB", "Express", "Tailwind CSS"].map(
            (skill) => (
              <span
                key={skill}
                className="px-4 py-2 bg-white rounded-xl shadow text-sm"
              >
                {skill}
              </span>
            )
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section className="text-center py-16">
        <h2 className="text-2xl font-semibold">Contact Me</h2>
        <p className="mt-4">Email: your@email.com</p>
        <div className="mt-6">
          <Button>Send Message</Button>
        </div>
      </section>
    </div>
  );
}
