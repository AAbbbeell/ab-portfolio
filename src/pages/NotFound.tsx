import { useEffect } from "react";
import Link from "next/link";
import SEO from "@/components/SEO";

const NotFound = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <SEO
        title="404 - Page Not Found | Emeku Abel Portfolio"
        description="The page you are looking for could not be found. Return to Emeku Abel's portfolio homepage."
        noindex
      />
      
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-gray-600">Oops! Page not found</p>
        <Link href="/" className="text-blue-500 underline hover:text-blue-700">
          Return to Home
        </Link>
      </div>
    </div>
    </>
  );
};

export default NotFound;
