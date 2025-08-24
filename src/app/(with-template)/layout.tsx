import Navbar from "@/components/layout/navbar";
export default function WithTemplateLayout({ children }: { children: React.ReactNode }) {
  return (
      <div>
        <Navbar />
        {children}
      </div>
  );
}
