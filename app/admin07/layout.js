export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return <div className="min-h-screen bg-[#F8F6F1] px-6 py-10 md:px-12">{children}</div>;
}
