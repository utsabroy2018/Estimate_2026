import React, { useEffect } from "react";
import logo from "../../Assets/Images/Estimate_White.png";

function LegalLayout({ title, effectiveDate, intro, sections }) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} | Estimate`;
    window.scrollTo(0, 0);
    return () => {
      document.title = previousTitle;
    };
  }, [title]);

  return (
    <div className="bg-blue-900 min-h-screen p-3 sm:p-8">
      <main className="bg-white max-w-4xl mx-auto rounded-3xl shadow-lg px-5 py-8 sm:px-12 sm:py-12">
        <header className="border-b border-gray-200 pb-6 mb-8">
          <img src={logo} className="h-24 mb-6" alt="Estimate" />
          <h1 className="text-2xl sm:text-3xl font-bold text-blue-900">
            {title}
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Effective date: {effectiveDate}
          </p>
        </header>

        <p className="text-gray-700 leading-7">{intro}</p>

        {sections.map(({ heading, paragraphs = [], points = [] }, index) => (
          <section key={heading} className="mt-8">
            <h2 className="text-lg font-bold text-blue-900">
              {index + 1}. {heading}
            </h2>
            {paragraphs.map((text) => (
              <p key={text} className="mt-3 text-gray-700 leading-7">
                {text}
              </p>
            ))}
            {points.length > 0 && (
              <ul className="mt-3 list-disc pl-6 space-y-2 text-gray-700 leading-7">
                {points.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </main>
    </div>
  );
}

export default LegalLayout;
