"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import HeroBillboardGallery from "@/components/sections/hero/HeroBillboardGallery";
import ProductCardFour from "@/components/sections/product/ProductCardFour";
import FeatureCardTwentyOne from "@/components/sections/feature/FeatureCardTwentyOne";
import TestimonialCardFive from "@/components/sections/testimonial/TestimonialCardFive";
import MetricCardTwo from "@/components/sections/metrics/MetricCardTwo";
import FaqBase from "@/components/sections/faq/FaqBase";
import ContactCenter from "@/components/sections/contact/ContactCenter";
import FooterMedia from "@/components/sections/footer/FooterMedia";
import { Watch, Sparkles, Award, Star, TrendingUp, HelpCircle, Bell } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="mediumLarge"
      sizing="mediumLargeSizeMediumTitles"
      background="fluid"
      cardStyle="gradient-radial"
      primaryButtonStyle="flat"
      secondaryButtonStyle="layered"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          navItems={[
            { name: "Shop", id: "products" },
            { name: "About", id: "about" },
            { name: "Reviews", id: "testimonials" },
            { name: "FAQ", id: "faq" },
            { name: "Contact", id: "contact" },
          ]}
          button={{ text: "Order Now", href: "products" }}
          brandName="Prestige Watches"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardGallery
          title="Premium Men's Watch Store"
          description="Discover our exclusive collection of luxury wristwatches crafted for the discerning gentleman. From classic leather watches to premium designer pieces, find your perfect timepiece."
          tag="Luxury Collection"
          tagIcon={Watch}
          background={{ variant: "radial-gradient" }}
          buttons={[
            { text: "Shop Now", href: "#products" },
            { text: "Learn More", href: "#about" },
          ]}
          mediaItems={[
            {
              imageSrc:
                "http://img.b2bpic.net/free-photo/pensive-bearded-man-dark-suit-is-checking-what-time-is-now-dark-photo-studio_613910-12654.jpg?_wi=1",              imageAlt: "Luxury watch collection showcase"},
            {
              imageSrc:
                "http://img.b2bpic.net/free-photo/close-up-modern-man-accessories_1328-2271.jpg?_wi=1",              imageAlt: "Premium gold watch"},
            {
              imageSrc:
                "http://img.b2bpic.net/free-photo/fashion-portrait-young-businessman-handsome-model-man-casual-cloth-suit-with-accessories-hands_158538-9455.jpg?_wi=1",              imageAlt: "Classic leather timepiece"},
            {
              imageSrc:
                "http://img.b2bpic.net/free-photo/pensive-bearded-man-dark-suit-is-checking-what-time-is-now-dark-photo-studio_613910-12654.jpg?_wi=2",              imageAlt: "Professional stainless steel watch"},
            {
              imageSrc:
                "http://img.b2bpic.net/free-photo/pensive-bearded-man-dark-suit-is-checking-what-time-is-now-dark-photo-studio_613910-12654.jpg?_wi=3",              imageAlt: "Elegant silver wristwatch"},
          ]}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardFour
          products={[
            {
              id: "1",              name: "Classic Leather Watch",              price: "$35",              variant: "Brown Leather • Water Resistant",              imageSrc:
                "http://img.b2bpic.net/free-photo/fashion-portrait-young-businessman-handsome-model-man-casual-cloth-suit-with-accessories-hands_158538-9455.jpg?_wi=2",              imageAlt: "Classic brown leather watch"},
            {
              id: "2",              name: "Minimal Black Watch",              price: "$40",              variant: "Black Face • Minimalist Design",              imageSrc:
                "http://img.b2bpic.net/free-photo/pensive-bearded-man-dark-suit-is-checking-what-time-is-now-dark-photo-studio_613910-12654.jpg?_wi=4",              imageAlt: "Minimalist black wristwatch"},
            {
              id: "3",              name: "Stainless Steel Watch",              price: "$50",              variant: "Silver • Professional Grade",              imageSrc:
                "http://img.b2bpic.net/free-photo/pensive-bearded-man-dark-suit-is-checking-what-time-is-now-dark-photo-studio_613910-12654.jpg?_wi=5",              imageAlt: "Professional stainless steel watch"},
            {
              id: "4",              name: "Luxury Gold Watch",              price: "$80",              variant: "Gold Plated • Premium Finish",              imageSrc:
                "http://img.b2bpic.net/free-photo/close-up-modern-man-accessories_1328-2271.jpg?_wi=2",              imageAlt: "Luxury gold watch"},
            {
              id: "5",              name: "Sport Chronograph Watch",              price: "$55",              variant: "Black • Chronograph Function",              imageSrc:
                "http://img.b2bpic.net/free-photo/modern-black-watch-wrist-man-sitting-car_181624-58251.jpg?_wi=1",              imageAlt: "Sport chronograph watch"},
            {
              id: "6",              name: "Elegant Silver Watch",              price: "$60",              variant: "Silver • Dress Watch",              imageSrc:
                "http://img.b2bpic.net/free-photo/pensive-bearded-man-dark-suit-is-checking-what-time-is-now-dark-photo-studio_613910-12654.jpg?_wi=6",              imageAlt: "Elegant silver dress watch"},
            {
              id: "7",              name: "Tactical Sport Watch",              price: "$65",              variant: "Black • Outdoor Ready",              imageSrc:
                "http://img.b2bpic.net/free-photo/female-jogger-looking-smartwatch_23-2148762285.jpg",              imageAlt: "Tactical sport watch"},
            {
              id: "8",              name: "Smart Fitness Watch",              price: "$75",              variant: "Black • Smart Features",              imageSrc:
                "http://img.b2bpic.net/free-photo/muscular-athletic-man-looks-smartphone-screen-downloads-songs-playlist-training-holds-bottle-with-fresh-water-wears-casual-t-shirt-has-regular-workout-poses-outdoors-healthy-lifestyle_273609-57634.jpg",              imageAlt: "Smart fitness watch"},
            {
              id: "9",              name: "Business Style Watch",              price: "$45",              variant: "Black Leather • Executive",              imageSrc:
                "http://img.b2bpic.net/free-photo/business-men-carry-laptops-parking-lot_1359-1372.jpg?_wi=1",              imageAlt: "Business style watch"},
            {
              id: "10",              name: "Premium Designer Watch",              price: "$90",              variant: "Gold • Limited Edition",              imageSrc:
                "http://img.b2bpic.net/free-photo/pensive-bearded-man-dark-suit-is-checking-what-time-is-now-dark-photo-studio_613910-12654.jpg?_wi=7",              imageAlt: "Premium designer watch"},
          ]}
          title="Our Watch Collection"
          description="Handpicked premium watches for every style and occasion"
          tag="Featured"
          tagIcon={Sparkles}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="about" data-section="about">
        <FeatureCardTwentyOne
          title="Why Choose Prestige Watches"
          description="We offer premium timepieces with exceptional quality and value. Every watch is carefully selected and inspected to meet our high standards."
          tag="Our Commitment"
          tagIcon={Award}
          imageSrc="http://img.b2bpic.net/free-vector/extended-warranty-service-stamp-with-tick-mark-design_1017-61518.jpg"
          imageAlt="Quality assurance and warranty"
          mediaPosition="right"
          accordionItems={[
            {
              id: "1",              title: "30-Day Money-Back Guarantee",              content:
                "Not completely satisfied? We offer a full 30-day return policy with no questions asked. Your satisfaction is our priority."},
            {
              id: "2",              title: "Free Worldwide Delivery",              content:
                "Enjoy free shipping on all orders. We partner with leading logistics providers to ensure your watch arrives safely and on time."},
            {
              id: "3",              title: "Secure Checkout Process",              content:
                "Shop with confidence using our encrypted payment system. Your personal and financial information is completely protected."},
            {
              id: "4",              title: "Premium Watch Selection",              content:
                "Curated collection of luxury watches from trusted manufacturers, ensuring authenticity and quality with every purchase."},
          ]}
          buttons={[{ text: "View All Benefits", href: "#contact" }]}
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFive
          testimonials={[
            {
              id: "1",              name: "Ahmed Hassan, Business Owner",              date: "Date: 15 January 2025",              title: "Exceptional Quality and Service",              quote:
                "I've purchased three watches from Prestige Watches now. The quality is outstanding and the customer service is responsive and professional. Highly recommend!",              tag: "Verified Buyer",              avatarSrc:
                "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg",              avatarAlt: "Ahmed Hassan",              imageSrc:
                "http://img.b2bpic.net/free-photo/close-up-modern-man-accessories_1328-2271.jpg?_wi=3",              imageAlt: "Premium gold watch"},
            {
              id: "2",              name: "Rashid Al-Maktoum, Executive",              date: "Date: 12 January 2025",              title: "Perfect Luxury Choice",              quote:
                "These luxury watches are perfect for professional settings. The craftsmanship and attention to detail are remarkable. Worth every penny.",              tag: "Premium Customer",              avatarSrc:
                "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg",              avatarAlt: "Rashid Al-Maktoum",              imageSrc:
                "http://img.b2bpic.net/free-photo/pensive-bearded-man-dark-suit-is-checking-what-time-is-now-dark-photo-studio_613910-12654.jpg?_wi=8",              imageAlt: "Elegant silver dress watch"},
            {
              id: "3",              name: "Mohammad Karim, Entrepreneur",              date: "Date: 8 January 2025",              title: "Best Watch Store Experience",              quote:
                "Fast delivery, authentic products, and excellent communication throughout the process. This is my go-to store for watches.",              tag: "Verified Buyer",              avatarSrc:
                "http://img.b2bpic.net/free-photo/young-handsome-man-wearing-casual-clothes-with-happy-cool-smile-face-lucky-person_839833-3198.jpg",              avatarAlt: "Mohammad Karim",              imageSrc:
                "http://img.b2bpic.net/free-photo/modern-black-watch-wrist-man-sitting-car_181624-58251.jpg?_wi=2",              imageAlt: "Sport chronograph watch"},
            {
              id: "4",              name: "Dmitri Volkov, Collector",              date: "Date: 5 January 2025",              title: "Authentic Premium Timepieces",              quote:
                "As a watch collector, I appreciate the authenticity and quality. Prestige Watches delivers exactly what they promise.",              tag: "Collector",              avatarSrc:
                "http://img.b2bpic.net/free-photo/handsome-man-smiling-happy-face-portrait-close-up_53876-143272.jpg",              avatarAlt: "Dmitri Volkov",              imageSrc:
                "http://img.b2bpic.net/free-photo/fashion-portrait-young-businessman-handsome-model-man-casual-cloth-suit-with-accessories-hands_158538-9455.jpg?_wi=3",              imageAlt: "Classic leather timepiece"},
            {
              id: "5",              name: "Sergei Petrov, CEO",              date: "Date: 2 January 2025",              title: "Professional Excellence",              quote:
                "The entire purchasing experience was seamless. The watch arrived perfectly packaged and on time. Outstanding service!",              tag: "Premium Buyer",              avatarSrc:
                "http://img.b2bpic.net/free-photo/confident-european-businessman-smiling-closeup-portrait-jobs-career-campaign_53876-128975.jpg",              avatarAlt: "Sergei Petrov",              imageSrc:
                "http://img.b2bpic.net/free-photo/business-men-carry-laptops-parking-lot_1359-1372.jpg?_wi=2",              imageAlt: "Business style watch"},
            {
              id: "6",              name: "Ivan Sokolov, Professional",              date: "Date: 28 December 2024",              title: "Incredible Value for Money",              quote:
                "Great quality watches at competitive prices. The variety in the collection means something for every taste and budget.",              tag: "Verified Buyer",              avatarSrc:
                "http://img.b2bpic.net/free-photo/portrait-young-bearded-man-xa_1163-2031.jpg",              avatarAlt: "Ivan Sokolov",              imageSrc:
                "http://img.b2bpic.net/free-photo/pensive-bearded-man-dark-suit-is-checking-what-time-is-now-dark-photo-studio_613910-12654.jpg?_wi=9",              imageAlt: "Minimalist black wristwatch"},
          ]}
          title="What Our Customers Say"
          description="Join thousands of satisfied customers who trust Prestige Watches for their timepiece needs"
          tag="Customer Reviews"
          tagIcon={Star}
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardTwo
          metrics={[
            {
              id: "1",              value: "10K+",              description: "Satisfied Customers Worldwide"},
            { id: "2", value: "30 Days", description: "Money-Back Guarantee" },
            { id: "3", value: "Free", description: "Worldwide Shipping" },
            { id: "4", value: "100%", description: "Authentic Guaranteed" },
          ]}
          title="Why Trust Prestige Watches"
          description="Our commitment to excellence backed by impressive results"
          tag="Our Track Record"
          tagIcon={TrendingUp}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqBase
          faqs={[
            {
              id: "1",              title: "Are all watches authentic?",              content:
                "Yes, all watches sold on Prestige Watches are 100% authentic. We source directly from authorized manufacturers and distributors. Each watch comes with proper documentation and certification."},
            {
              id: "2",              title: "What is the warranty period?",              content:
                "All watches come with a 2-year manufacturer warranty covering defects in materials and workmanship. We also offer an extended warranty option for additional peace of mind."},
            {
              id: "3",              title: "Do you offer international shipping?",              content:
                "Yes, we ship worldwide with free delivery. Orders typically arrive within 7-14 business days depending on your location. We provide tracking information for all shipments."},
            {
              id: "4",              title: "What is your return policy?",              content:
                "We offer a hassle-free 30-day money-back guarantee. If you're not completely satisfied, simply contact us within 30 days of purchase for a full refund or exchange."},
            {
              id: "5",              title: "Do you offer payment plans?",              content:
                "Yes, we work with several payment providers to offer flexible payment plans. You can also contact us directly to discuss custom payment arrangements for larger purchases."},
            {
              id: "6",              title: "How can I order via WhatsApp?",              content:
                "Simply click the 'Order on WhatsApp' button on our website or contact us directly at our WhatsApp number. Our team will assist you with product selection, pricing, and order placement in real-time."},
          ]}
          title="Frequently Asked Questions"
          description="Get answers to common questions about our watches and services"
          tag="Help & Support"
          tagIcon={HelpCircle}
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Newsletter"
          title="Stay Updated with New Collections"
          description="Subscribe to our newsletter to receive exclusive offers, new watch collections, and special discounts. Join thousands of watch enthusiasts already enjoying our premium service."
          tagIcon={Bell}
          background={{ variant: "rotated-rays-animated-grid" }}
          useInvertedBackground={false}
          inputPlaceholder="Enter your email"
          buttonText="Subscribe Now"
          termsText="We respect your privacy. Unsubscribe anytime. By subscribing, you agree to our Terms and Conditions."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/pensive-bearded-man-dark-suit-is-checking-what-time-is-now-dark-photo-studio_613910-12654.jpg?_wi=10"
          imageAlt="Prestige Watches collection"
          logoText="Prestige Watches"
          copyrightText="© 2025 Prestige Watches. All rights reserved."
          columns={[
            {
              title: "Shop",              items: [
                { label: "Classic Watches", href: "#products" },
                { label: "Luxury Collection", href: "#products" },
                { label: "Sport Watches", href: "#products" },
                { label: "Designer Watches", href: "#products" },
              ],
            },
            {
              title: "Support",              items: [
                { label: "Contact Us", href: "#contact" },
                { label: "FAQ", href: "#faq" },
                { label: "Shipping Info", href: "#" },
                { label: "Returns", href: "#" },
              ],
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms & Conditions", href: "#" },
                { label: "Cookie Policy", href: "#" },
                { label: "Warranty", href: "#" },
              ],
            },
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
