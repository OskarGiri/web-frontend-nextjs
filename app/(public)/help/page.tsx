"use client";

/**
 * Help & FAQ Page
 */

import { useState } from "react";
import { Container } from "@/app/ui/layouts/Container";
import { PageHeader } from "@/app/ui/layouts/PageHeader";
import { Button } from "@/app/ui/components";
import { Card } from "@/app/ui/components";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export default function HelpPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const faqItems: FAQItem[] = [
    {
      id: "1",
      category: "Getting Started",
      question: "How do I create an account?",
      answer:
        'Click on "Get Started" on the home page and fill in your details. You\'ll need a valid email address and a password. After registration, complete your profile with photos and bio.',
    },
    {
      id: "2",
      category: "Getting Started",
      question: "How do I upload photos?",
      answer:
        "Go to your Profile page and click on the photo section. You can upload up to 6 photos. We recommend using clear, recent photos where your face is visible.",
    },
    {
      id: "3",
      category: "Matching",
      question: "How does the matching algorithm work?",
      answer:
        "Our algorithm considers your preferences, interests, location, and activity. We use machine learning to show you profiles that are most likely to be compatible.",
    },
    {
      id: "4",
      category: "Matching",
      question: "What happens when I like someone?",
      answer:
        "When you like someone, they'll be notified about you. If they like you back, it's a match! You can then start chatting with them.",
    },
    {
      id: "5",
      category: "Messaging",
      question: "How do I send a message?",
      answer:
        "Once you match with someone, go to the Matches page and click on their profile. You'll see a chat interface where you can send messages.",
    },
    {
      id: "6",
      category: "Messaging",
      question: "Is my data private?",
      answer:
        "Yes, your data is encrypted and secure. We never share your information with third parties. You can control your privacy settings in the Settings page.",
    },
    {
      id: "7",
      category: "Safety",
      question: "How do I report inappropriate behavior?",
      answer:
        'If you encounter any inappropriate behavior, click on the three dots menu on their profile and select "Report User". Our team will review it immediately.',
    },
    {
      id: "8",
      category: "Safety",
      question: "What should I do before meeting someone?",
      answer:
        "Always meet in public places first. Let a friend know where you're going. Share your location with someone you trust. Trust your instincts and take your time getting to know someone.",
    },
    {
      id: "9",
      category: "Account",
      question: "How do I change my password?",
      answer:
        'Go to Settings, click on "Account", and then "Change Password". You\'ll need to enter your current password and then set a new one.',
    },
    {
      id: "10",
      category: "Account",
      question: "How do I delete my account?",
      answer:
        'Go to Settings, scroll to the "Danger Zone" section, and click "Delete Account". This action is permanent and cannot be undone.',
    },
  ];

  const categories = ["all", ...new Set(faqItems.map((item) => item.category))];
  const filteredItems =
    selectedCategory === "all"
      ? faqItems
      : faqItems.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white pb-20">
      <Container>
        <PageHeader
          title="â“ Help & FAQ"
          subtitle="Find answers to common questions"
        />

        {/* Contact Support */}
        <Card
          padding="lg"
          className="mt-8 bg-gradient-to-r from-blue-500 to-purple-500 text-white"
        >
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-2">ðŸ’¬ Need More Help?</h3>
              <p className="opacity-90">
                Contact our support team - we typically respond within 2 hours
              </p>
            </div>
            <Button variant="secondary" size="lg" className="mt-4 md:mt-0">
              Contact Support
            </Button>
          </div>
        </Card>

        {/* Categories */}
        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full font-semibold transition ${
                selectedCategory === category
                  ? "bg-red-500 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {category === "all" ? "All" : category}
            </button>
          ))}
        </div>

        {/* FAQ Items */}
        <div className="mt-8 space-y-3">
          {filteredItems.map((item) => (
            <Card
              key={item.id}
              padding="lg"
              className="overflow-hidden hover:shadow-lg transition"
            >
              <button
                onClick={() =>
                  setExpandedId(expandedId === item.id ? null : item.id)
                }
                className="w-full px-6 py-4 text-left hover:bg-gray-50 flex items-center justify-between"
              >
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 text-lg">
                    {item.question}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{item.category}</p>
                </div>
                <span className="ml-4 text-2xl">
                  {expandedId === item.id ? "â–¼" : "â–¶"}
                </span>
              </button>

              {expandedId === item.id && (
                <div className="px-6 py-4 bg-gray-50 border-t">
                  <p className="text-gray-700 leading-relaxed">{item.answer}</p>
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* Resources Section */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {[
            {
              icon: "ðŸ“š",
              title: "User Guide",
              description: "Learn how to make the most of Blink",
            },
            {
              icon: "âš–ï¸",
              title: "Terms & Conditions",
              description: "Our policies and guidelines",
            },
            {
              icon: "ðŸ›¡ï¸",
              title: "Privacy Policy",
              description: "How we protect your data",
            },
          ].map((resource) => (
            <Card key={resource.title} padding="lg" className="text-center">
              <div className="text-5xl mb-4">{resource.icon}</div>
              <h3 className="text-lg font-bold mb-2">{resource.title}</h3>
              <p className="text-gray-600 mb-4">{resource.description}</p>
              <Button variant="outline" size="sm" fullWidth>
                Read More
              </Button>
            </Card>
          ))}
        </div>

        {/* Community */}
        <Card
          padding="lg"
          className="mt-12 bg-gradient-to-br from-green-50 to-teal-50"
        >
          <h3 className="text-2xl font-bold mb-4 gradient-text">
            ðŸ‘¥ Join Our Community
          </h3>
          <p className="text-gray-700 mb-6">
            Connect with other users, share advice, and make friends on our
            community forum and social media.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button variant="primary" size="sm">
              Join Discord
            </Button>
            <Button variant="secondary" size="sm">
              Follow Twitter
            </Button>
            <Button variant="outline" size="sm">
              Like Facebook
            </Button>
          </div>
        </Card>
      </Container>
    </div>
  );
}

