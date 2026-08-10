import { Portfolio } from '../../domain/models/Portfolio';

export const seoService = {
  generateMetaTags: (portfolio: any) => {
    const heroSection = portfolio.sections.find((s: any) => s.type === 'Hero');
    const title = heroSection?.content?.title || 'Professional Portfolio';
    const description = heroSection?.content?.subtitle || 'Welcome to my digital portfolio showcasing my projects and skills.';
    
    return {
      title: `${title} | Portfolio`,
      description,
      keywords: 'portfolio, resume, projects, professional, ' + (portfolio.sections.find((s: any) => s.type === 'Skills')?.content?.skills?.join(', ') || ''),
    };
  },

  generateOpenGraph: (portfolio: any) => {
    const meta = seoService.generateMetaTags(portfolio);
    // Prefer a project banner if available, otherwise fallback to generic
    const projects = portfolio.sections.find((s: any) => s.type === 'Projects')?.content?.projects;
    const image = (projects && projects[0]?.banner) ? projects[0].banner : 'https://portfolix.ai/default-og.png';

    return {
      'og:title': meta.title,
      'og:description': meta.description,
      'og:type': 'website',
      'og:url': `https://portfolix.ai/${portfolio.slug}`,
      'og:image': image,
      'twitter:card': 'summary_large_image',
      'twitter:title': meta.title,
      'twitter:description': meta.description,
      'twitter:image': image,
    };
  },

  generateStructuredData: (portfolio: any) => {
    const meta = seoService.generateMetaTags(portfolio);
    
    // Schema.org JSON-LD for a Person
    return {
      "@context": "https://schema.org",
      "@type": "Person",
      "name": meta.title.split(' | ')[0],
      "url": `https://portfolix.ai/${portfolio.slug}`,
      "jobTitle": meta.description,
      "worksFor": {
        "@type": "Organization",
        "name": "Self"
      }
    };
  },

  calculateSEOScore: (portfolio: any) => {
    let score = 100;
    const meta = seoService.generateMetaTags(portfolio);
    
    // Basic heuristics
    if (meta.title.length < 10) score -= 10;
    if (meta.title.length > 60) score -= 5;
    if (meta.description.length < 50) score -= 15;
    if (meta.description.length > 160) score -= 10;
    
    const hasProjects = portfolio.sections.some((s: any) => s.type === 'Projects');
    if (!hasProjects) score -= 20;

    const hasAbout = portfolio.sections.some((s: any) => s.type === 'About');
    if (!hasAbout) score -= 10;

    return Math.max(0, Math.min(100, score)); // Clamp between 0-100
  },

  generateSitemap: (portfolio: any) => {
    const baseUrl = `https://portfolix.ai/${portfolio.slug}`;
    const date = new Date().toISOString().split('T')[0];
    
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}</loc>
    <lastmod>${date}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`;
  },

  generateRobotsTxt: (portfolio: any) => {
    return `User-agent: *
Allow: /

Sitemap: https://portfolix.ai/${portfolio.slug}/sitemap.xml`;
  }
};
