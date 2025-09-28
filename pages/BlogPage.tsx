import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { posts } from './posts';

const BlogPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Wszystkie');

  const categories = ['Wszystkie', ...new Set(posts.map(post => post.category))];
  const filteredPosts = activeCategory === 'Wszystkie'
    ? posts
    : posts.filter(post => post.category === activeCategory);

  return (
    <>
      <Helmet>
        <title>Blog | Eksperckie Porady Podatkowe Hiszpania</title>
        <meta name="description" content="Przewodnik ekspercki po podatkach i prawie hiszpańskim. Profesjonalne porady od specjalistów PGK dla Polaków w Hiszpanii." />
        <link rel="canonical" href="https://pgkhiszpania.com/blog" />
        <meta property="og:title" content="Blog | Eksperckie Porady Podatkowe" />
        <meta property="og:description" content="Przewodnik ekspercki po podatkach i prawie hiszpańskim" />
      </Helmet>

      {/* Clean Blog Hero */}
      <section className="bg-gradient-to-br from-pgk-dark via-pgk-dark to-pgk-blue text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-pgk-gold/20 to-transparent opacity-80"></div>
        <div className="relative z-10">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-block p-4 bg-white/20 rounded-lg mb-6">
              <span className="text-2xl">📚</span>
            </div>
            <h1 className="text-5xl font-black tracking-tight sm:text-6xl lg:text-7xl">
              <span className="block text-white">
                Wiedza
              </span>
              <span className="block text-4xl sm:text-5xl lg:text-6xl font-bold text-pgk-gold-light mt-2">
                która generuje wartość
              </span>
            </h1>
            <p className="mt-6 text-xl sm:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              Eksperckie porady podatkowe i prawne dla Polaków w Hiszpanii. Poznaj tajniki systemu podatkowego i uniknij kosztownych błędów.
            </p>

            {/* CTA */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:info@pgkhiszpania.com"
                className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-pgk-gold via-pgk-gold-light to-pgk-gold-dark text-pgk-blue font-bold text-lg rounded-2xl shadow-luxury hover:shadow-glow-gold transition-all duration-300 hover:scale-105 transform"
              >
                <span className="relative z-10 flex items-center">
                  🎯 Skonsultuj swój przypadek
                  <svg className="w-6 h-6 ml-3 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-pgk-gold to-pgk-gold-light rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </a>
            </div>
          </div>
        </div>
      </div>

    </section>

      {/* Clean Content Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Filter Section */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-pgk-blue mb-4">
                Wybierz kategorię wiedzy
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-pgk-gold to-pgk-gold-light mx-auto rounded-full"></div>
            </div>

            <div className="flex flex-wrap justify-center gap-3 md:gap-4">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-6 py-3 rounded-lg font-semibold text-sm md:text-base transition-all duration-300 border-2 ${
                    activeCategory === category
                      ? 'bg-pgk-gold text-pgk-blue border-pgk-gold'
                      : 'bg-white border-pgk-blue/20 text-pgk-blue hover:bg-pgk-blue/5 hover:border-pgk-gold'
                  }`}
                >
                  <span className="relative z-10">{category}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Article Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <article key={post.slug} className="group relative bg-white rounded-2xl shadow-premium hover:shadow-luxury transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 overflow-hidden">
                {/* Featured Badge */}
                {index === 0 && (
                  <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-pgk-gold to-pgk-gold-light text-pgk-blue px-3 py-1 rounded-full text-xs font-bold">
                    POPULARNE
                  </div>
                )}

                {/* Premium hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-pgk-gold/5 to-pgk-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative p-6 md:p-8">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-pgk-gold/20 to-pgk-gold-light/20 rounded-lg flex items-center justify-center mr-3">
                      <span className="text-pgk-gold text-lg">📄</span>
                    </div>
                    <span className="text-sm font-semibold text-pgk-gold uppercase tracking-wide">
                      {post.category}
                    </span>
                  </div>

                  <Link to={`/blog/${post.slug}`} className="block">
                    <h2 className="text-xl md:text-2xl font-bold text-pgk-blue group-hover:text-pgk-gold transition-colors duration-300 leading-tight">
                      {post.title}
                    </h2>

                    <p className="mt-4 text-gray-600 text-sm md:text-base leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </Link>

                  <div className="mt-6 flex items-center justify-between">
                    <Link
                      to={`/blog/${post.slug}`}
                      className="group/btn inline-flex items-center text-pgk-gold font-bold hover:text-pgk-blue transition-colors duration-300"
                    >
                      <span>Czytaj dalej</span>
                      <svg className="w-5 h-5 ml-2 transition-transform duration-300 group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>

                    <div className="text-gray-400 text-sm">
                      {post.date}
                    </div>
                  </div>
                </div>

                {/* Premium bottom accent */}
                <div className="h-1 bg-gradient-to-r from-pgk-gold via-pgk-gold-light to-pgk-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </article>
            ))}
          </div>

          {/* Clean Conversion Section */}
          <div className="mt-20 relative">
            <div className="bg-pgk-blue rounded-2xl p-8 md:p-10 text-white text-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-pgk-gold/5 to-transparent opacity-50"></div>
              <div className="relative z-10 max-w-2xl mx-auto">
                <h3 className="text-3xl font-bold mb-4">
                  Ostrzeżenie: Legalne porady nie są na pogaduszki z AI
                </h3>
                <p className="text-lg text-gray-100 mb-8">
                  ⚠️ Nie szukaj rozwiązań w ChatGPT. Może określić Twoje realia podatkowe jako "hipotetyczne". Multy jednak będą bardzo realne!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="mailto:info@pgkhiszpania.com"
                    className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-pgk-gold to-pgk-gold-light text-pgk-blue font-bold rounded-xl shadow-luxury hover:shadow-glow-gold transition-all duration-300 hover:scale-105 transform"
                  >
                    Skontaktuj się z nami
                  </a>
                  <a
                    href="tel:+34644106222"
                    className="inline-flex items-center px-8 py-4 bg-white/20 backdrop-blur-sm text-white font-bold rounded-xl border border-white/30 hover:bg-white/30 transition-all duration-300"
                  >
                    +34 644 106 222
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogPage;
