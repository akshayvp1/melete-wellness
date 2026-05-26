import React from "react";
import Image from "next/image";
import { Smartphone, CheckSquare } from "lucide-react";
import Badge from "@/components/user/about/Badge";
import GooglePlayButton from "@/components/user/about/GooglePlayButton";
import AppStoreButton from "@/components/user/about/AppStoreButton";
import { FeatureItem } from "@/types/types";

const AppDownloadSection: React.FC = () => {
  const features: FeatureItem[] = [
    { text: "24/7 access to professional therapists" },
    { text: "Secure video, voice, and chat therapy sessions" },
    { text: "Track your mental health progress with insights" },
    { text: "Access a library of therapeutic resources" },
    { text: "Healthcare-grade privacy and security" },
  ];

  return (
    <section
      className="py-12"
      style={{ backgroundColor: '#D5EDE5' }}
      aria-labelledby="app-download-heading"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8 items-center">
            <div className="w-full lg:w-1/2">
              <div className="text-center lg:text-left mb-6">
                <Badge
                  icon={<Smartphone className="w-4 h-4" aria-hidden="true" />}
                  className="inline-flex"
                >
                  Download the MELETE App
                </Badge>
              </div>

              <h2
                id="app-download-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-light mb-4 leading-tight text-gray-900 text-center lg:text-left"
              >
                Mental Health Support <br />
                <span className="font-semibold text-[#015F4A]">
                  Anytime, Anywhere
                </span>
              </h2>

              <p className="text-lg sm:text-xl text-gray-600 mb-6 leading-relaxed text-center lg:text-left">
                Download the MELETE app to connect with licensed therapists,
                track your mental health progress, and access evidence-based
                resources on the go.
              </p>

              <div className="space-y-3 mb-6">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center lg:justify-start"
                  >
                    <CheckSquare
                      className="w-5 h-5 text-[#015F4A] mr-3 flex-shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-gray-600 text-sm sm:text-base">
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <GooglePlayButton />
                <AppStoreButton />
              </div>
            </div>

            <div className="flex justify-center lg:justify-end w-full lg:w-1/2">
              <div
                className="relative w-[280px] h-[560px] rounded-[2.5rem] bg-black border-[12px] border-gray-900 shadow-2xl overflow-hidden"
                style={{
                  transform: "perspective(1000px) rotateY(-5deg) rotateX(2deg)",
                  transformStyle: "preserve-3d",
                }}
              >
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl z-20" />

                {/* Screen Content */}
                <div className="relative w-full h-full rounded-[1.8rem] overflow-hidden">
                  <Image
                    src="/assets/meleteapp.jpg"
                    alt="MELETE mobile app interface"
                    fill
                    className="object-cover"
                    sizes="280px"
                  />
                </div>

                {/* Screen Reflection Effect */}
                <div
                  className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none rounded-[1.8rem]"
                  style={{ mixBlendMode: "overlay" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDownloadSection;
