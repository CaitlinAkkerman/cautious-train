import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, ExternalLink, ChevronLeft } from "lucide-react";
import { Link } from "react-router-dom";

interface Certificate {
  id: string;
  title: string;
  filename: string;
  color: string;
  description: string;
}

const certificates: Certificate[] = [
  {
    id: "foundations",
    title: "Foundations: Data, Data, Everywhere",
    filename: "foundations_cert.pdf",
    color: "#f72ed2",
    description: "Core principles of data analytics and the data analysis process.",
  },
  {
    id: "prepare",
    title: "Prepare Data for Exploration",
    filename: "prepare_data_cert.pdf",
    color: "#8ff0d3",
    description: "Data collection, organization, and preparation techniques.",
  },
  {
    id: "process",
    title: "Process Data from Dirty to Clean",
    filename: "process_data_cert.pdf",
    color: "#bdff2e",
    description: "Data cleaning, validation, and integrity best practices.",
  },
  {
    id: "query",
    title: "Query Databases with SQL",
    filename: "querying_databases_cert.pdf",
    color: "#f6b3d3",
    description: "SQL fundamentals for data extraction and manipulation.",
  },
  {
    id: "analyze",
    title: "Analyze Data to Answer Questions",
    filename: "analyza_data_cert.pdf",
    color: "#c9a8f2",
    description: "Statistical analysis and data interpretation methods.",
  },
  {
    id: "visualize",
    title: "Share Data Through the Art of Visualization",
    filename: "charts_dashboards_cert.pdf",
    color: "#ff8be6",
    description: "Creating compelling charts, dashboards, and data stories.",
  },
  {
    id: "decisions",
    title: "Ask Questions to Make Data-Driven Decidions",
    filename: "data_driven_decisions_cert.pdf",
    color: "#b8f5e3",
    description: "Learn how to ask effective questions, make data-driven decisions, and meet stakeholders’ needs.",
  },
];

function CertificateCard({ cert, index }: { cert: Certificate; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card
      className="group relative flex h-full min-h-[240px] flex-col overflow-hidden rounded-3xl border bg-card backdrop-blur-md transition-all duration-300"
      style={{
        transform: isHovered ? "translateY(-4px)" : "translateY(0)",
        borderColor: isHovered ? cert.color : undefined,
        boxShadow: isHovered ? `0 0 40px -8px ${cert.color}` : "none",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="absolute inset-0 rounded-xl transition-opacity duration-300"
        style={{
          background: `linear-gradient(135deg, ${cert.color}15, transparent)`,
          opacity: isHovered ? 1 : 0.5,
        }}
      />



      <CardHeader className="relative z-10 pb-2">
        <div className="flex items-center gap-3">
          <Award className="h-8 w-8 shrink-0" style={{ color: cert.color }} />
          <CardTitle className="font-display text-lg tracking-tight">
            {cert.title}
          </CardTitle>
        </div>
      </CardHeader>

      <CardContent className="relative z-10 flex flex-1 flex-col">
        <p className="text-muted-foreground leading-relaxed mb-4">
          {cert.description}
        </p>

        <a
          href={`/api/certificates/${cert.filename}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center gap-2 self-start text-sm font-medium transition-colors hover:opacity-80"
          style={{ color: cert.color }}
        >
          <ExternalLink className="w-4 h-4" />
          View Certificate
        </a>
      </CardContent>
    </Card>
  );
}

export default function Certificates() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="px-5 pt-8">
        <div className="max-w-[980px] mx-auto flex items-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-bold text-foreground backdrop-blur-md transition-colors hover:text-primary"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Portfolio
          </Link>
        </div>
      </header>

      <main className="max-w-[980px] mx-auto px-5 pb-16">
      {/* Hero Section */}
      <section className="pt-12 pb-8 md:pt-20">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <Award className="w-12 h-12 text-primary" />
            <Badge variant="outline" className="font-medium border-primary/40 text-primary">
              Google Career Certificates
            </Badge>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-6">
            <span className="block">Data Analytics</span>
            <span className="block text-trip">Certificates</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
            Seven-course professional certificate program covering the complete data analysis workflow from raw data to actionable insights.
          </p>
        </div>
      </section>

      {/* Certificates Grid */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl mb-8 text-primary">
            All Certificates ({certificates.length})
          </h2>

          <div className="grid grid-cols-1 auto-rows-fr gap-5 md:grid-cols-2">
            {certificates.map((cert, index) => (
              <CertificateCard key={cert.id} cert={cert} index={index} />
            ))}
          </div>
        </div>
      </section>

      </main>

      {/* Footer */}
      <footer className="px-6 py-16 text-center border-t border-border/50">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm text-muted-foreground">
            Google Data Analytics Professional Certificate • Coursera
          </p>
        </div>
      </footer>
    </div>
  );
}