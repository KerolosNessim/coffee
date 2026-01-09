import { Button } from "@/components/ui/button";
import { ArrowRight, Boxes, LayoutDashboard, Link2, Smartphone, Store } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Smartphone className="w-8 h-8 text-main-gold" />,
      title: "Customer App",
      description: "Easy and fast ordering from anywhere, with discounts and loyalty rewards."
    },
    {
      icon: <Store className="w-8 h-8 text-main-gold" />,
      title: "Branch System",
      description: "Manage orders, tables, and kitchen smoothly and organized."
    },
    {
      icon: <LayoutDashboard className="w-8 h-8 text-main-gold" />,
      title: "Manager System",
      description: "Daily reports, employee tracking, and accurate statistics for right decision making."
    },
    {
      icon: <Boxes className="w-8 h-8 text-main-gold" />,
      title: "Inventory Management",
      description: "Automatic alerts, waste reduction, and identifying best-selling products."
    },
    {
      icon: <Link2 className="w-8 h-8 text-main-gold" />,
      title: "Full Integration",
      description: "All systems connected to operate your restaurant without chaos."
    }
  ];

  return (
    <div className="min-h-screen py-8 space-y-10 bg-linear-to-br from-main-gold/20 via-white to-main-green/10">

      {/* Hero Section */}
      <div className="container mx-auto px-4  flex flex-col items-center text-center">
        <div className="mb-8 w-32 h-32 rounded-3xl overflow-hidden border-4 border-main-green shadow-xl">
          <img src="/subcode-logo.jpg" alt="Getin Coffee Logo" className="w-full h-full object-cover" />
        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-main-green mb-6">
          The Future of Coffee Management
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mb-10">
          A complete ecosystem to manage your coffee shop efficiently, from customer orders to inventory control.
        </p>

        <Button
          onClick={() => navigate('/login')}
          className="h-14 px-8 text-lg font-bold bg-main-green hover:bg-main-green/90 text-main-gold rounded-full shadow-lg transition-all hover:scale-105 cursor-pointer"
        >
          Go to Project <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
      </div>

      {/* Features Grid */}
      <div className="container mx-auto px-12 ">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white p-8 rounded-2xl shadow-lg border border-main-green/10 hover:shadow-2xl hover:border-main-green/30 transition-all duration-300"
            >
              <div className="mb-4 bg-main-green w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-main-green mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className=" text-center text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} {" "}
          <a href="https://subcodeco.com" target="_blank" rel="noopener noreferrer" className="text-main-green hover:underline font-bold">
            Subcode
          </a>
          . All rights reserved.</p>
      </footer>
    </div>
  );
}
