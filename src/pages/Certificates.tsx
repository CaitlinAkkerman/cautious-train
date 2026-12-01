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
    color: "#ff2bd6",
    description: "Core principles of data analytics and the data analysis process.",
  },
  {
    id: "prepare",
    title: "Prepare Data for Exploration",
    filename: "prepare_data_cert.pdf",
    color: "#00f0ff",
    description: "Data collection, organization, and preparation techniques.",
  },
  {
    id: "process",
    title: "Process Data from Dirty to Clean",
    filename: "process_data_cert.pdf",
    color: "#fff200",
    description: "Data cleaning, validation, and integrity best practices.",
  },
  {
    id: "query",
    title: "Query Databases with SQL",
    filename: "querying_databases_cert.pdf",
    color: "#ff7a00",
    description: "SQL fundamentals for data extraction and manipulation.",
  },
  {
    id: "analyze",
    title: "Analyze Data to Answer Questions",
    filename: "analyza_data_cert.pdf",
    color: "#b66dff",
    description: "Statistical analysis and data interpretation methods.",
  },
  {
    id: "visualize",
    title: "Share Data Through the Art of Visualization",
    filename: "charts_dashboards_cert.pdf",
    color: "#c6ff00",
    description: "Creating compelling charts, dashboards, and data stories.",
  },
  {
    id: "decisions",
    title: "Ask Questions to Make Data-Driven Decidions",
    filename: "data_driven_decisions_cert.pdf",
    color: "#ff1744",
    description: "Learn how to ask effective questions, make data-driven decisions, and meet stakeholders’ needs.",
  },
];

function CertificateCard({ cert, index }: { cert: Certificate; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card
      className="neon-card group relative flex h-full min-h-[240px] flex-col overflow-hidden transition-all duration-300"
      style={{
        transform: isHovered ? "translateY(-4px)" : "translateY(0)",
        borderColor: cert.color,
        boxShadow: `${isHovered ? 7 : 4}px ${isHovered ? 7 : 4}px 0 ${cert.color}`,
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
          <CardTitle className="font-display text-lg font-normal tracking-wide">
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
            className="nav-pill inline-flex items-center gap-2 px-4 py-2 text-sm font-bold text-foreground hover:text-primary transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Portfolio
          </Link>
        </div>
      </header>

      <main className="max-w-[980px] mx-auto px-5 pb-16">
      {/* Hero Section */}
      <section className="slab">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <Award className="w-12 h-12 text-[#fff200]" />
            <Badge variant="outline" className="font-medium border-[#00f0ff]/50 text-[#00f0ff]">
              Google Career Certificates
            </Badge>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-6">
            <span className="block">Data Analytics</span>
            <span className="block" style={{ color: "#4285F4" }}>Certificates</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
            Seven-course professional certificate program covering the complete data analysis workflow from raw data to actionable insights.
          </p>
        </div>
      </section>

      {/* Certificates Grid */}
      <section className="slab ring-hot">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl mb-8">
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