"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import { Layout, Rocket, Search, Sparkles, TrendingUp } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="mediumLargeSizeMediumTitles"
        background="fluid"
        cardStyle="gradient-mesh"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="DigitalPro"
      button={{
        text: "Buy Now",
        href: "#pricing",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardTestimonial
      useInvertedBackground={false}
      background={{
        variant: "animated-grid",
      }}
      title="Launch Your Digital Product with Impact. Convert More."
      description="The premium landing page template crafted for Gumroad. Showcase your product with sleek design, fluid animations, and a conversion-optimized layout that drives sales."
      testimonials={[
        {
          name: "Sarah J.",
          handle: "@sarah_tech",
          testimonial: "This template is a game-changer for my Gumroad sales. The design is impeccable, and the conversion rates have soared!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/businessman-wearing-coat_1098-3778.jpg",
          imageAlt: "Sarah J.",
        },
        {
          name: "Michael C.",
          handle: "@michaels_digital",
          testimonial: "DigitalPro saved me countless hours. The modern aesthetic and smooth animations are exactly what I needed to stand out.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/pensive-young-bearded-man-wearing-white-shirt-black-hat-touching-his-chin-looking-ahead-him-with-faint-smile-using-laptop-listen-his-favorite-music-online-earphones_273609-1950.jpg",
          imageAlt: "Michael C.",
        },
        {
          name: "Emily R.",
          handle: "@emily_ux",
          testimonial: "My product looked instantly more professional. The Glassmorphism effects really add that high-end touch. Highly recommend!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-modern-woman-dressed-jacket-glasses-poses-pink-with-serious-emotions-clasped-hands_291650-1132.jpg",
          imageAlt: "Emily R.",
        },
        {
          name: "David K.",
          handle: "@david_creator",
          testimonial: "The subtle fade-in animations and hover effects on the features section are fantastic. It creates a truly engaging user experience.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/mature-businessman-with-laptop-looking-away_23-2147955281.jpg",
          imageAlt: "David K.",
        },
        {
          name: "Jessica L.",
          handle: "@jessica_dev",
          testimonial: "From installation to customization, everything was seamless. The template is bug-free and delivers on its promise of a premium feel.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-architect-using-touch-screen-building-model-maquette-layout-engineer-working-with-blueprint-plan-construction-development-graphic-design-architectural-office_482257-31903.jpg",
          imageAlt: "Jessica L.",
        },
      ]}
      testimonialRotationInterval={5000}
      tagAnimation="blur-reveal"
      buttons={[
        {
          text: "Get the Template",
          href: "#pricing",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/cute-young-woman-thick-cotton-unlabeled-hoodie-smiling_633478-2226.jpg",
          alt: "Customer avatar 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-businessman-cartoon-style_23-2151133865.jpg",
          alt: "Customer avatar 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/interested-black-man-woolen-elegant-jacket-close-up-portrait-handsome-guy-with-dark-skin-wears-headphones_197531-21842.jpg",
          alt: "Customer avatar 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/person-eyeglasses-beside-blue-neon-signage_410324-127.jpg",
          alt: "Customer avatar 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/abstract-portrait-with-light-effects_23-2151118158.jpg",
          alt: "Professional avatar 5",
        },
      ]}
      avatarText="Trusted by 1000+ creators"
      imageSrc="http://img.b2bpic.net/free-photo/digital-tablet-online-learning_53876-97299.jpg"
      imageAlt="Digital product interface showcasing premium features"
      mediaAnimation="reveal-blur"
      titleAnimation="reveal-blur"
      marqueeItems={[
        {
          type: "text-icon",
          text: "High Conversion Rate",
          icon: TrendingUp,
        },
        {
          type: "text-icon",
          text: "Sleek Modern Design",
          icon: Sparkles,
        },
        {
          type: "text-icon",
          text: "Fully Responsive",
          icon: Layout,
        },
        {
          type: "text-icon",
          text: "SEO Optimized",
          icon: Search,
        },
        {
          type: "text-icon",
          text: "Quick Setup",
          icon: Rocket,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="default"
      useInvertedBackground={false}
      title="Engineered for Conversion. Optimized for Impact."
      description="DigitalPro isn't just a template; it's a strategic tool designed to elevate your digital product. Built with modern UI/UX principles, every element guides your visitors towards a decision, maximizing your sales potential on platforms like Gumroad."
      bulletPoints={[
        {
          title: "Fully Customizable",
          description: "Tailor every aspect to match your brand. Intuitive controls make design changes effortless.",
        },
        {
          title: "Flawlessly Responsive",
          description: "Looks stunning and performs flawlessly on any device, ensuring a premium experience for all users.",
        },
        {
          title: "SEO-Optimized Structure",
          description: "Built with search engines in mind, helping your product get discovered organically and drive traffic.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-vector/dashboard-admin-panel-with-gradient-style_23-2147865033.jpg"
      imageAlt="Sleek dashboard interface with data and digital product elements"
      mediaAnimation="reveal-blur"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSix
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Customizable Design",
          description: "Easily adapt colors, fonts, and layouts to perfectly align with your brand identity and product aesthetic.",
          imageSrc: "http://img.b2bpic.net/free-photo/industrial-designers-working-office-together_23-2149307797.jpg",
          imageAlt: "Abstract web design concept with glowing elements",
        },
        {
          title: "Seamless Responsiveness",
          description: "Ensure your product looks impeccable and functions flawlessly across all devices, from desktop to mobile.",
          imageSrc: "http://img.b2bpic.net/free-photo/minimal-style-device-screen_23-2151913289.jpg",
          imageAlt: "Multiple device screens showing responsive website",
        },
        {
          title: "Optimized for SEO",
          description: "Gain better visibility on search engines with a clean, structured codebase that's built for discoverability.",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-render-social-media-icons_1048-8398.jpg",
          imageAlt: "Abstract visual representing SEO optimization",
        },
      ]}
      title="Features That Elevate Your Product."
      description="Highlight what makes your digital offering indispensable with these beautifully designed sections. Each component is meticulously crafted for maximum visual appeal and conversion."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "metric-1",
          value: "200%+",
          title: "Conversion Lift",
          items: [
            "Optimized CTAs",
            "Engaging Layouts",
            "Social Proof Integration",
          ],
        },
        {
          id: "metric-2",
          value: "99.9%",
          title: "Uptime & Reliability",
          items: [
            "Robust Architecture",
            "Bug-Free Codebase",
            "Seamless Performance",
          ],
        },
        {
          id: "metric-3",
          value: "5-Star",
          title: "User Ratings",
          items: [
            "Exceptional UX",
            "Modern Aesthetic",
            "Developer Friendly",
          ],
        },
      ]}
      title="Proven Results, Built-In."
      description="Track and showcase your success effortlessly. This template provides components to highlight key metrics and build instant credibility with your audience, fostering trust and encouraging purchases."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardEight
      animationType="scale-rotate"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic-license",
          badge: "Standard",
          price: "$49",
          subtitle: "Single Product License",
          buttons: [
            {
              text: "Get Standard",
              href: "#",
            },
          ],
          features: [
            "1 Landing Page Template",
            "Basic Customization Options",
            "Standard Documentation",
            "Community Support",
          ],
        },
        {
          id: "pro-license",
          badge: "Popular",
          badgeIcon: Sparkles,
          price: "$99",
          subtitle: "Unlimited Products License",
          buttons: [
            {
              text: "Get Pro",
              href: "#",
            },
          ],
          features: [
            "Unlimited Landing Pages",
            "Advanced Customization",
            "Premium Documentation",
            "Priority Email Support",
            "Future Updates Included",
          ],
        },
        {
          id: "agency-license",
          badge: "Enterprise",
          price: "$299",
          subtitle: "Agency & Commercial Use",
          buttons: [
            {
              text: "Contact Us",
              href: "#contact",
            },
          ],
          features: [
            "All Pro Features",
            "Client Project Rights",
            "Dedicated Account Manager",
            "Custom Integrations",
            "Extended Commercial License",
          ],
        },
      ]}
      title="Unlock Premium Features."
      description="Choose the perfect license for your needs. Whether for a single product or unlimited projects, DigitalPro scales with your ambition and empowers your Gumroad business."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="This template exceeded all my expectations. The modern touches and conversion-focused design genuinely helped me increase my digital product sales by a significant margin. It's truly a premium asset for any Gumroad seller looking to make an impact!"
      rating={5}
      author="Jordan P., Successful Gumroad Seller"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/young-man-works-computer-night_169016-62908.jpg",
          alt: "Customer Avatar 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/cybersecurity-digital-protection_23-2151967437.jpg",
          alt: "Customer Avatar 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-woman-holding-coffee-cup_23-2148815600.jpg",
          alt: "Customer Avatar 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/authentic-book-club-scene_23-2150104578.jpg",
          alt: "Customer Avatar 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/shocked-man-vr-goggles_23-2147805642.jpg",
          alt: "Customer Avatar 5",
        },
      ]}
      ratingAnimation="reveal-blur"
      avatarsAnimation="reveal-blur"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq-1",
          title: "What is included with the DigitalPro template?",
          content: "DigitalPro includes a fully responsive landing page template, customizable sections for features, pricing, testimonials, and contact, alongside comprehensive documentation and future updates.",
        },
        {
          id: "faq-2",
          title: "Is the template easy to customize?",
          content: "Yes, DigitalPro is designed with ease of customization in mind. It comes with clear instructions and a clean code structure allowing for quick modifications to match your brand.",
        },
        {
          id: "faq-3",
          title: "Can I use DigitalPro for multiple products?",
          content: "Our 'Pro License' and 'Enterprise License' plans allow for use across multiple or unlimited products, perfect for growing your digital empire. Refer to the pricing section for details.",
        },
      ]}
      sideTitle="Your Questions, Answered."
      sideDescription="Find quick answers to the most common questions about the DigitalPro landing page template. If you can't find what you're looking for, feel free to reach out to us directly."
      faqsAnimation="reveal-blur"
      textPosition="left"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Questions?"
      title="Ready to Boost Your Sales?"
      description="Don't miss out on the opportunity to transform your digital product launches. Get DigitalPro today and start converting like never before. Our team is here to help you get started."
      buttons={[
        {
          text: "Get DigitalPro Now",
          href: "#pricing",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="DigitalPro"
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "Features",
              href: "#features",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
          ],
        },
        {
          title: "Resources",
          items: [
            {
              label: "FAQ",
              href: "#faq",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 DigitalPro. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
