"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import AboutMetric from '@/components/sections/about/AboutMetric';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import ContactFaq from '@/components/sections/contact/ContactFaq';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Award, Heart, Mail, Sparkles, Star, TrendingUp } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="mediumSmall"
      sizing="medium"
      background="grid"
      cardStyle="inset"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          brandName="Kadambari Fashions"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Collections", id: "collections" },
            { name: "Why Us", id: "whyus" },
            { name: "Testimonials", id: "testimonials" },
            { name: "Contact", id: "contact" }
          ]}
          bottomLeftText="Timeless Ethnic Elegance"
          bottomRightText="hello@kadambarisfashions.com"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroLogo
          logoText="Elevate Every Occasion with Timeless Ethnic Elegance"
          description="Fine silk Maheshwari, Chanderi, and Dola fabrics crafted with intricate embroidery—designed to make you stand out without the inflated price tag. Experience affordable luxury with personalized service."
          imageSrc="http://img.b2bpic.net/free-photo/young-woman-posing-while-wearing-traditional-sari-garment_23-2149565177.jpg"
          imageAlt="Premium ethnic wear model wearing luxury silk saree"
          buttonAnimation="slide-up"
          buttons={[
            { text: "Explore Collection", href: "#collections" },
            { text: "Learn More", href: "#whyus" }
          ]}
          ariaLabel="Kadambari Fashions hero section"
        />
      </div>

      <div id="metrics" data-section="metrics">
        <AboutMetric
          title="Trusted by Thousands"
          metrics={[
            { icon: Star, label: "Customer Ratings", value: "42★" },
            { icon: Heart, label: "Happy Customers", value: "2500+" },
            { icon: Award, label: "Years of Craftsmanship", value: "15+" }
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={false}
          ariaLabel="Trust metrics and customer ratings"
        />
      </div>

      <div id="collections" data-section="collections">
        <ProductCardTwo
          title="Featured Collections"
          description="Explore our curated selection of premium ethnic wear, each piece crafted with meticulous attention to fabric quality and embroidery detail."
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          products={[
            {
              id: "saree-1",              brand: "Kadambari Fashions",              name: "Maheshwari Silk Saree",              price: "₹8,500",              rating: 5,
              reviewCount: "156",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-woman-wearing-traditional-sari-garment_23-2149565142.jpg",              imageAlt: "Premium Maheshwari silk saree with embroidery"
            },
            {
              id: "suit-1",              brand: "Kadambari Fashions",              name: "Designer Embroidered Suit",              price: "₹7,200",              rating: 5,
              reviewCount: "98",              imageSrc: "http://img.b2bpic.net/free-photo/fashion-businessman-model-dressed-elegant-checkered-suit-posing-near-gray-wall-street-background-metrosexual-with-luxury-watch-wrist_158538-14226.jpg",              imageAlt: "Luxury designer ethnic suit collection"
            },
            {
              id: "saree-2",              brand: "Kadambari Fashions",              name: "Dola Silk Saree",              price: "₹6,800",              rating: 5,
              reviewCount: "124",              imageSrc: "http://img.b2bpic.net/free-photo/carpets-market-marrakech_23-2148129810.jpg",              imageAlt: "Premium dola silk ethnic saree"
            }
          ]}
          ariaLabel="Featured collections section"
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardTwo
          title="Complete Product Range"
          description="Browse our full catalog of ethically sourced, premium quality ethnic wear designed for celebration and everyday elegance."
          textboxLayout="default"
          useInvertedBackground={true}
          gridVariant="four-items-2x2-equal-grid"
          animationType="slide-up"
          products={[
            {
              id: "product-1",              brand: "Kadambari Fashions",              name: "Maheshwari Embroidered Saree",              price: "₹9,200",              rating: 5,
              reviewCount: "187",              imageSrc: "http://img.b2bpic.net/free-vector/assortment-boho-watercolor-patterns_23-2147620504.jpg",              imageAlt: "Maheshwari silk saree with intricate embroidery"
            },
            {
              id: "product-2",              brand: "Kadambari Fashions",              name: "Chanderi Silk Saree",              price: "₹7,900",              rating: 5,
              reviewCount: "142",              imageSrc: "http://img.b2bpic.net/free-photo/knitting-golden-ribbon-carpet_114579-12291.jpg",              imageAlt: "Premium Chanderi silk saree"
            },
            {
              id: "product-3",              brand: "Kadambari Fashions",              name: "Designer Ethnic Suit",              price: "₹8,100",              rating: 5,
              reviewCount: "109",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-sexy-handsome-fashion-male-model-man-dressed-elegant-suit-black-studio-lights-background-glasses_158538-9600.jpg",              imageAlt: "Luxury embroidered ethnic designer suit"
            },
            {
              id: "product-4",              brand: "Kadambari Fashions",              name: "Dola Embroidered Saree",              price: "₹7,500",              rating: 5,
              reviewCount: "165",              imageSrc: "http://img.b2bpic.net/free-photo/fabric-texture-background_1385-1949.jpg",              imageAlt: "Premium dola silk embroidered saree"
            }
          ]}
          ariaLabel="Complete product range section"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFive
          title="What Our Customers Say"
          description="Real stories from customers who trust Kadambari Fashions for their most important celebrations and everyday elegance."
          textboxLayout="default"
          useInvertedBackground={false}
          testimonials={[
            {
              id: "testimonial-1",              name: "Priya Sharma",              date: "2 months ago",              title: "Perfect for my daughter's wedding",              quote: "The quality of the saree exceeded my expectations. The Maheshwari silk feels luxurious, and the embroidery is absolutely stunning. Personalized service was impeccable.",              tag: "Wedding",              avatarSrc: "http://img.b2bpic.net/free-photo/portrait-young-natural-looking-smiling-happy-hipster-pretty-woman-pink-shirt-posing-isolated-white-studio-background_285396-2866.jpg",              avatarAlt: "Priya Sharma"
            },
            {
              id: "testimonial-2",              name: "Anjali Patel",              date: "1 month ago",              title: "Affordable luxury—truly!",              quote: "I was skeptical about the price point, but when the suit arrived, I understood why it's called affordable luxury. The craftsmanship is premium, and the price is honest.",              tag: "Designer Suit",              avatarSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-young-business-woman_158595-4746.jpg",              avatarAlt: "Anjali Patel"
            },
            {
              id: "testimonial-3",              name: "Divya Rao",              date: "3 weeks ago",              title: "Customer service that cares",              quote: "From selection to delivery, the team made me feel valued. They helped me choose the right fabric and even offered styling suggestions. Highly recommend!",              tag: "Saree",              avatarSrc: "http://img.b2bpic.net/free-photo/young-happy-women-student-property-business-background-beautiful-young-business-woman_1391-64.jpg",              avatarAlt: "Divya Rao"
            },
            {
              id: "testimonial-4",              name: "Meera Nair",              date: "3 weeks ago",              title: "Durable and timeless",              quote: "I've worn this Chanderi saree multiple times now, and it still looks fresh. The fabric quality is unmatched. I'm already ordering another piece!",              tag: "Quality",              avatarSrc: "http://img.b2bpic.net/free-photo/portrait-pretty-woman-smiling_291650-272.jpg",              avatarAlt: "Meera Nair"
            },
            {
              id: "testimonial-5",              name: "Sneha Verma",              date: "2 weeks ago",              title: "Best investment for celebrations",              quote: "Every celebration I attend, someone asks where I got my ethnic wear. Kadambari Fashions has become my go-to. Authentic, beautiful, and honest pricing.",              tag: "Festive Wear",              avatarSrc: "http://img.b2bpic.net/free-photo/afro-american-woman-smiling-close-up_23-2148336947.jpg",              avatarAlt: "Sneha Verma"
            },
            {
              id: "testimonial-6",              name: "Rakhi Sharma",              date: "1 week ago",              title: "Premium quality without premium stress",              quote: "The detailed product descriptions and fabric information helped me make the perfect choice. No returns needed—everything was exactly as described.",              tag: "Shopping Experience",              avatarSrc: "http://img.b2bpic.net/free-photo/portrait-young-natural-looking-smiling-happy-hipster-pretty-woman-pink-shirt-posing-isolated-white-studio-background_285396-2866.jpg",              avatarAlt: "Rakhi Sharma"
            }
          ]}
          ariaLabel="Customer testimonials section"
        />
      </div>

      <div id="whyus" data-section="whyus">
        <FeatureCardTwentyFive
          title="Why Choose Kadambari Fashions"
          description="We're committed to delivering premium ethnic wear with honest pricing, exceptional service, and products that celebrate your elegance."
          textboxLayout="default"
          useInvertedBackground={true}
          animationType="slide-up"
          features={[
            {
              title: "Premium Fabric Quality",              description: "Each piece is crafted from finest silk—Maheshwari, Chanderi, and Dola—sourced directly for purity and durability.",              icon: Sparkles,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/yellow-brown-raw-fusilli-pasta-blue-background-high-quality-photo_114579-36285.jpg?_wi=1",                  imageAlt: "Premium silk fabric texture and embroidery detail"
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/yellow-brown-raw-fusilli-pasta-blue-background-high-quality-photo_114579-36285.jpg?_wi=2",                  imageAlt: "Close-up of fine embroidery on luxury fabric"
                }
              ]
            },
            {
              title: "Honest Pricing",              description: "No inflated luxury markups. We believe quality ethnic wear should be accessible. You get premium feel at fair, transparent prices.",              icon: TrendingUp,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-vector/hundred-percent-guarantee-labels-set_23-2148722205.jpg?_wi=1",                  imageAlt: "Transparent pricing and authenticity certification"
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-vector/hundred-percent-guarantee-labels-set_23-2148722205.jpg?_wi=2",                  imageAlt: "Quality assurance and price transparency"
                }
              ]
            },
            {
              title: "Customer-First Service",              description: "Our team is trained to understand your needs. Personalized styling advice, detailed product information, and hassle-free exchanges ensure your satisfaction.",              icon: Heart,
              mediaItems: [
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/psychological-therapy-support-group-meeting_23-2151044463.jpg?_wi=1",                  imageAlt: "Professional customer service team support"
                },
                {
                  imageSrc: "http://img.b2bpic.net/free-photo/psychological-therapy-support-group-meeting_23-2151044463.jpg?_wi=2",                  imageAlt: "Friendly and helpful customer support"
                }
              ]
            }
          ]}
          ariaLabel="Why choose Kadambari Fashions section"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Find answers to common questions about our products, service, and ordering process."
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
          faqs={[
            {
              id: "faq-1",              title: "What makes your fabrics premium?",              content: "We source directly from trusted weavers and suppliers in India who specialize in traditional silk weaving. Each fabric undergoes quality checks to ensure durability, color fastness, and authentic texture. Maheshwari, Chanderi, and Dola silks are hand-loomed or carefully woven to maintain their unique characteristics."
            },
            {
              id: "faq-2",              title: "How do I know the price is fair?",              content: "We believe in complete transparency. Our pricing reflects the true cost of premium fabrics, skilled embroidery, and ethical sourcing—without the typical luxury markup. You're paying for quality and craftsmanship, not just a brand name."
            },
            {
              id: "faq-3",              title: "Can I visit the store to feel the fabric before purchasing?",              content: "Yes! We welcome you to visit our store to experience the fabrics firsthand. Our team can help you select the perfect piece based on occasion, skin tone, and personal preference. We're here to make your shopping experience personal and joyful."
            },
            {
              id: "faq-4",              title: "What if I'm unsure about my size or fit?",              content: "We provide detailed size guides and product descriptions. Our customer service team can offer personalized sizing recommendations based on your body type and preferences. Additionally, we offer hassle-free exchanges if the fit isn't perfect."
            },
            {
              id: "faq-5",              title: "How should I care for my ethnic wear?",              content: "Each piece comes with detailed care instructions specific to the fabric type. Generally, gentle hand washing in cold water and air drying helps preserve the fabric's luster and embroidery. We recommend professional dry cleaning for heavily embroidered pieces."
            },
            {
              id: "faq-6",              title: "Do you offer customization or made-to-order pieces?",              content: "Yes! We offer limited customization options including fabric selection, embroidery modifications, and personalized tailoring. Contact our team to discuss your custom requirements and lead times."
            }
          ]}
          ariaLabel="Frequently asked questions section"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactFaq
          ctaTitle="Connect With Our Team"
          ctaDescription="Have questions about our products or service? We'd love to help you find the perfect piece for your celebration or everyday elegance."
          ctaButton={{ text: "Send us a Message", href: "mailto:hello@kadambarisfashions.com" }}
          ctaIcon={Mail}
          useInvertedBackground={true}
          animationType="slide-up"
          faqs={[
            {
              id: "contact-1",              title: "Email",              content: "hello@kadambarisfashions.com - We respond to all inquiries within 24 hours."
            },
            {
              id: "contact-2",              title: "Phone",              content: "Available Tuesday to Saturday, 10 AM to 6 PM IST. Call us for personalized styling or product queries."
            },
            {
              id: "contact-3",              title: "Visit Our Store",              content: "Experience our collection in person. Visit us to feel the fabrics, get personalized styling advice, and connect with our team directly."
            },
            {
              id: "contact-4",              title: "Returns & Exchanges",              content: "We offer hassle-free exchanges within 14 days of purchase. Defective items are eligible for full refunds. Our priority is your satisfaction."
            },
            {
              id: "contact-5",              title: "Customization",              content: "Interested in custom embroidery, fabric blends, or made-to-order pieces? Contact us to discuss your unique requirements."
            },
            {
              id: "contact-6",              title: "Gift Options",              content: "Perfect gift for loved ones? We offer gift wrapping, personalized notes, and easy size exchanges for gift purchases."
            }
          ]}
          ariaLabel="Contact and FAQ section"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="Kadambari Fashions"
          copyrightText="© 2024 Kadambari Fashions. All rights reserved."
          columns={[
            {
              title: "Shop",              items: [
                { label: "Sarees", href: "#collections" },
                { label: "Designer Suits", href: "#collections" },
                { label: "Festive Wear", href: "#collections" },
                { label: "New Collection", href: "#products" }
              ]
            },
            {
              title: "About",              items: [
                { label: "Our Story", href: "#whyus" },
                { label: "Craftsmanship", href: "#whyus" },
                { label: "Quality Standards", href: "#whyus" },
                { label: "Customer Reviews", href: "#testimonials" }
              ]
            },
            {
              title: "Support",              items: [
                { label: "FAQ", href: "#faq" },
                { label: "Contact Us", href: "#contact" },
                { label: "Shipping Info", href: "#" },
                { label: "Returns & Exchanges", href: "#contact" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Accessibility", href: "#" },
                { label: "Sitemap", href: "#" }
              ]
            }
          ]}
          ariaLabel="Site footer"
        />
      </div>
    </ThemeProvider>
  );
}