
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "@printnest/shared-ui/services/api";

function ContentPages() {
  const { slug } = useParams();

  const [pages, setPages] = useState([]);
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchContent = async () => {
      try {
        setLoading(true);
        setError("");

        if (slug) {
          const data = await api.get(
            `/api/content/pages/${slug}/`
          );
          setPage(data);
        } else {
          const data = await api.get("/api/content/pages/");
          setPages(
            Array.isArray(data) ? data : data.results || []
          );
        }
      } catch (err) {
        setError(err.message || "Unable to load website content.");
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, [slug]);

  if (loading) {
    return <p className="text-center py-16">Loading...</p>;
  }

  if (error) {
    return (
      <p className="text-center text-red-600 py-16">{error}</p>
    );
  }

  if (slug) {
    if (!page) {
      return <p className="text-center py-16">Page not found.</p>;
    }

    return (
      <main className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-900">
          {page.title}
        </h1>

        <div className="mt-6 text-gray-700 whitespace-pre-line leading-7">
          {page.content}
        </div>

        <p className="mt-8 text-sm text-gray-500">
          Last updated: {new Date(page.updated_at).toLocaleDateString()}
        </p>

        <Link
          to="/pages"
          className="inline-block mt-8 text-blue-600 hover:underline"
        >
          Back to Website Pages
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-900 text-center">
        Website Information
      </h1>

      <p className="text-center text-gray-600 mt-3 mb-10">
        Explore information about PrintNest.
      </p>

      {pages.length === 0 ? (
        <p className="text-center text-gray-600 py-8">
          No published pages are currently available.
        </p>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {pages.map((item) => (
            <Link
              key={item.id}
              to={`/pages/${item.slug}`}
              className="block bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md"
            >
              <h2 className="text-xl font-semibold text-gray-900">
                {item.title}
              </h2>

              <p className="mt-3 text-gray-600">
                {item.meta_description || "Read more about this page."}
              </p>

              <span className="inline-block mt-4 text-blue-600">
                Read More →
              </span>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}

export default ContentPages;
