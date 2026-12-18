
import { useEffect, useState } from "react";
import { api } from "@printnest/shared-ui/services/api";

function FAQs() {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFAQs = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await api.get("/api/content/faqs/");

        setFaqs(
          Array.isArray(data) ? data : data.results || []
        );
      } catch (err) {
        setError(err.message || "Unable to load FAQs.");
      } finally {
        setLoading(false);
      }
    };

    fetchFAQs();
  }, []);

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-900 text-center">
        Frequently Asked Questions
      </h1>

      <p className="text-gray-600 text-center mt-3 mb-10">
        Find answers to common questions about PrintNest.
      </p>

      {loading && (
        <p className="text-center py-8">
          Loading FAQs...
        </p>
      )}

      {error && (
        <p className="text-center text-red-600 py-8">
          {error}
        </p>
      )}

      {!loading && !error && faqs.length === 0 && (
        <p className="text-center text-gray-600 py-8">
          No FAQs are currently available.
        </p>
      )}

      <div className="space-y-5">
        {faqs.map((faq) => (
          <article
            key={faq.id}
            className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm"
          >
            {faq.category && (
              <p className="text-sm text-blue-600 font-medium mb-2">
                {faq.category}
              </p>
            )}

            <h2 className="text-lg font-semibold text-gray-900">
              {faq.question}
            </h2>

            <p className="mt-3 text-gray-600 whitespace-pre-line">
              {faq.answer}
            </p>
          </article>
        ))}
      </div>
    </main>
  );
}

export default FAQs;
