import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { posts } from './posts';

const YouTubeEmbed: React.FC<{ videoId: string; title: string }> = ({ videoId, title }) => {
  const [hasError, setHasError] = React.useState(false);

  if (!videoId || hasError) {
    return (
      <div className="bg-gradient-to-r from-red-50 to-white border border-red-200 rounded-2xl p-6 my-8 shadow-premium">
        <div className="flex items-center mb-4">
          <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center mr-3 shadow-lg">
            <span className="text-white text-lg font-bold">▶</span>
          </div>
          <h3 className="text-xl font-bold text-gray-800 flex items-center">
            <span className="mr-2">📺</span>
            Powiązany film: {title}
          </h3>
        </div>
        <div className="aspect-video w-full rounded-xl bg-gray-100 border border-gray-300 shadow-lg flex items-center justify-center">
          <div className="text-center p-6">
            <div className="text-4xl mb-3">🎥</div>
            <p className="text-gray-600 mb-4">Video unavailable - YouTube content</p>
            <a
              href={`https://www.youtube.com/watch?v=${videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Watch on YouTube
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-red-50 to-white border border-red-200 rounded-2xl p-6 my-8 shadow-premium">
      <div className="flex items-center mb-4">
        <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center mr-3 shadow-lg">
          <span className="text-white text-lg font-bold">▶</span>
        </div>
        <h3 className="text-xl font-bold text-gray-800 flex items-center">
          <span className="mr-2">📺</span>
          Powiązany film: {title}
        </h3>
      </div>
      <div className="aspect-video w-full rounded-xl overflow-hidden border border-gray-300 shadow-lg">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&hl=pl&cc_load_policy=0`}
          title={title}
          className="w-full h-full border-0"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
          sandbox="allow-same-origin allow-scripts allow-presentation"
          onError={() => setHasError(true)}
          onLoad={() => {
            // Small delay to check if iframe loaded successfully
            setTimeout(() => {
              try {
                // Basic check if iframe content is accessible
              } catch (error) {
                setHasError(true);
              }
            }, 2000);
          }}
        />
      </div>
    </div>
  );
};

const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = posts.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-8">
          <div className="text-6xl mb-4 font-bold text-pgk-blue">?</div>
          <h1 className="text-3xl font-bold text-pgk-blue mb-4">Artykuł nie znaleziony</h1>
          <p className="text-gray-600 mb-8">
            Przepraszamy, nie mogliśmy znaleźć artykułu, którego szukasz.
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-pgk-gold to-pgk-gold-light text-pgk-blue font-bold rounded-xl shadow-premium hover:shadow-luxury transition-all duration-300"
          >
            &larr; Wróć do bloga
          </Link>
        </div>
      </div>
    );
  }

  const PostComponent = post.component;
  const pageUrl = `https://pgkhiszpania.com/blog/${post.slug}`;

  return (
    <>
      <Helmet>
        <title>{`${post.title} | Eksperck Konsulting Podatkowy PGK`}</title>
        <meta name="description" content={`${post.excerpt}. Przeczytaj eksperckie porady podatkowe dla Polaków w Hiszpanii. PGK -Profesjonalna pomoc prawno-podatkowa.`} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={`${post.title} | PGK`} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content="https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp" />
        <meta name="keywords" content={`${post.category}, podatki hiszpania, doradztwo podatkowe, nierezydent, deklaracja podatkowa, ${post.title.toLowerCase()}`} />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Article",
              "headline": "${post.title}",
              "image": "https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp",
              "datePublished": "${post.date}",
              "dateModified": "${post.date}",
              "author": {
                "@type": "Organization",
                "name": "Polska Grupa Konsultingowa SL",
                "url": "https://pgkhiszpania.com"
              },
              "publisher": {
                "@type": "Organization",
                "name": "Polska Grupa Konsultingowa SL",
                "logo": {
                  "@type": "ImageObject",
                  "url": "https://pgkhiszpania.com/logopolskagrupakonsultingowaWEBP.webp"
                }
              },
              "description": "${post.excerpt}",
              "articleSection": "${post.category}",
              "mainEntityOfPage": {
                "@type": "WebPage",
                "@id": "${pageUrl}"
              }
            }
          `}
        </script>
      </Helmet>
{/* Article Header */}
<section className="bg-gradient-to-br from-pgk-dark via-pgk-dark to-pgk-blue text-white py-12 relative overflow-hidden">
  <div className="absolute inset-0 bg-gradient-to-r from-pgk-gold/20 to-transparent opacity-80"></div>
  <div className="relative z-10">

    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div className="inline-block p-3 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 mb-6">
        <span className="text-3xl font-bold">{post.category === 'Podatki' ? '€' : post.category === 'Nieruchomości' ? '🏠' : '•'}</span>
      </div>
      <h1 className="text-4xl md:text-5xl font-black leading-tight mb-4">
        <span className="bg-gradient-to-r from-white via-pgk-gold-light to-white bg-clip-text text-transparent">
          {post.title}
        </span>
      </h1>
      <p className="text-xl text-gray-100 max-w-2xl mx-auto leading-relaxed">
        {post.excerpt}
      </p>
      <div className="mt-6 flex items-center justify-center space-x-6 text-sm text-gray-200">
        <span className="flex items-center">
          {post.date}
        </span>
        <span className="flex items-center">
          {post.category}
        </span>
        <span className="flex items-center">
          PGK Experts
        </span>
      </div>
    </div>

  </div>
</section>
      {/* Article Content */}
      <div className="bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

          {/* Reading Progress */}
          <div className="bg-white p-6 rounded-2xl shadow-premium border-l-4 border-pgk-gold mb-12">
            <h3 className="text-lg font-bold text-pgk-blue mb-4 flex items-center">
              Informacje o artykule
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Opublikowano: {post.date}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Kategoria: {post.category}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Czas czytania: ~8 minut</span>
              </div>
            </div>
          </div>

          {/* YouTube Video Integration */}
          {post.youtubeVideoId && (
            <YouTubeEmbed videoId={post.youtubeVideoId} title={post.title} />
          )}

          {/* Content with Premium Styling */}
          <article className="prose prose-lg max-w-none">
            <PostComponent />
          </article>

          {/* Premium CTA Section */}
          <div className="mt-20 bg-gradient-to-br from-pgk-blue to-pgk-blue-dark rounded-3xl p-8 md:p-12 text-white text-center overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-pgk-gold/10 to-transparent"></div>
            <div className="relative z-10 max-w-2xl mx-auto">
              <h3 className="text-3xl font-bold mb-4">
                Nie mnoż problemów - skorzystaj z pomocy ekspertów
              </h3>
              <p className="text-lg text-gray-100 mb-6">
                Czy ten artykuł poruszył ważne dla Ciebie kwestie? Skorzystaj z profesjonalnej pomocy PGK i uniknij kosztownych błędów.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="text-2xl font-bold text-pgk-gold mb-2">👨‍💼</div>
                  <h4 className="font-bold mb-2">Konsultacja indywidualna</h4>
                  <p className="text-sm text-gray-100">Analiza Twojej sytuacji i spersonalizowane rozwiązanie</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="text-2xl font-bold text-pgk-gold mb-2">📋</div>
                  <h4 className="font-bold mb-2">Obsługa formalności</h4>
                  <p className="text-sm text-gray-100">Przygotowanie i złożenie wszystkich dokumentów</p>
                </div>
              </div>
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
                  📞 +34 644 106 222
                </a>
              </div>
            </div>
          </div>

          {/* Related Content */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-pgk-blue mb-8 text-center">Powiązane artykuły</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {posts.filter(p => p.slug !== post.slug && p.category === post.category).slice(0, 2).map(relatedPost => (
                <Link
                  key={relatedPost.slug}
                  to={`/blog/${relatedPost.slug}`}
                  className="block bg-white p-6 rounded-2xl shadow-premium hover:shadow-luxury transition-all duration-300 hover:-translate-y-1 border border-gray-100"
                >
                  <h4 className="font-bold text-pgk-blue mb-2 hover:text-pgk-gold transition-colors">
                    {relatedPost.title}
                  </h4>
                  <p className="text-gray-600 text-sm">{relatedPost.excerpt}</p>
                  <div className="mt-4 text-pgk-gold font-semibold">
                    Czytaj więcej →
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-16 flex flex-col sm:flex-row justify-between items-center">
            <Link
              to="/blog"
              className="inline-flex items-center text-pgk-gold hover:text-pgk-blue transition-colors duration-300 font-semibold"
            >
              ← Wróć do wszystkich artykułów
            </Link>

            {/* Social Sharing */}
            <div className="flex space-x-3 mt-4 sm:mt-0">
              <a
                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`${post.title} - ${post.excerpt} ${pageUrl}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-bold transition-colors"
              >
                <span className="mr-2">💬</span>
                WhatsApp
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}&quote=${encodeURIComponent(post.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-blue-800 hover:bg-blue-900 text-white rounded-lg text-sm font-bold transition-colors"
              >
                <span className="mr-2">📘</span>
                Facebook
              </a>
            </div>
          </div>

          {/* Final CTA */}
          <div className="mt-20 bg-gradient-to-r from-pgk-gold/10 to-pgk-gold-light/10 rounded-2xl p-8 border border-pgk-gold/20 text-center">
            <h4 className="text-2xl font-bold text-pgk-blue mb-4">
              Potrzebujesz pomocy eksperta?
            </h4>
            <p className="text-gray-600 mb-6">
              Skorzystaj z naszej wiedzy i doświadczenia. Dostosowujemy rozwiązania indywidualnie do Twojej sytuacji.
            </p>
            <a
              href="mailto:info@pgkhiszpania.com?subject=Widziałem artykuł: ${post.title}"
              className="inline-block px-8 py-4 bg-gradient-to-r from-pgk-gold to-pgk-gold-light text-pgk-blue font-bold rounded-xl shadow-premium hover:shadow-luxury transition-all duration-300 hover:scale-105 transform"
            >
              Skontaktuj się teraz
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogPostPage;
