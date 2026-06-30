"use client";

import { useState } from "react";
import { content, type Lang } from "@/data/content";
import { ruSiteCopy } from "@/data/ru-site-copy";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { Lightbulb, Target, Handshake, Eye, ExternalLink } from "lucide-react";

const valueIcons = [Lightbulb, Target, Handshake, Eye];

const founderHeading: Record<string, string> = {
  en: "Founders",
  ru: "Основатели",
  uz: "Asos солувчилар",
};

type Founder = {
  name: string;
  role: string;
  bio: string;
  expertise: string[];
  photo?: string;
  socials?: { label: string; href: string }[];
};

function FounderAvatar({ founder }: { founder: Founder }) {
  const [imageFailed, setImageFailed] = useState(false);
  const initials = founder.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#6c5ce7] to-[#00cec9] flex items-center justify-center shrink-0 overflow-hidden">
      {founder.photo && !imageFailed ? (
        <img
          src={founder.photo}
          alt={founder.name}
          className="w-full h-full object-cover"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <span className="text-3xl font-bold text-white">{initials}</span>
      )}
    </div>
  );
}

export default function AboutPage({ lang }: { lang: Lang }) {
  const t = lang === "ru" ? ruSiteCopy.about : content[lang].about;
  const founders = t.founders as Founder[];

  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Title & Mission */}
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-gradient mb-6">
              {t.title}
            </h1>
            <p className="text-lg text-[#ededed]/70 max-w-3xl mx-auto leading-relaxed">
              {t.mission}
            </p>
          </div>
        </RevealOnScroll>

        {/* Founders Section */}
        <RevealOnScroll>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-10 text-center">
            {founderHeading[lang]}
          </h2>
        </RevealOnScroll>

        <div className="grid md:grid-cols-2 gap-8 mb-20 max-w-5xl mx-auto">
          {founders.map((founder, i) => (
            <RevealOnScroll
              key={i}
              delay={i * 0.15}
              direction="up"
            >
              <Card className="glass h-full min-h-[430px] overflow-hidden">
                <CardContent className="p-8 h-full">
                  <div className="flex h-full flex-col items-center text-center gap-5">
                    <FounderAvatar founder={founder} />

                    <div>
                      <h3 className="text-xl font-display font-bold text-white">
                        {founder.name}
                      </h3>
                      <p className="text-[#00cec9] font-medium mt-1">
                        {founder.role}
                      </p>
                    </div>

                    <p className="text-[#ededed]/70 leading-relaxed text-sm">
                      {founder.bio}
                    </p>

                    <div className="flex flex-wrap justify-center gap-2 mt-1">
                      {founder.expertise.map((skill) => (
                        <Badge
                          key={skill}
                          variant="outline"
                          className="text-xs"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    {"socials" in founder && founder.socials && founder.socials.length > 0 && (
                      <div className="mt-auto flex flex-wrap justify-center gap-3 pt-2">
                        {founder.socials.map((social) => (
                          <a
                            key={social.href}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs text-white/60 hover:text-white hover:border-[#00cec9]/40 transition-colors"
                          >
                            {social.label}
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </RevealOnScroll>
          ))}
        </div>

        {/* Values Section */}
        <RevealOnScroll>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-8 text-center">
            {{ en: "Our Values", ru: "Наши ценности", uz: "Bizning qadriyatlar" }[lang]}
          </h2>
        </RevealOnScroll>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.values.map((value, i) => {
            const Icon = valueIcons[i % valueIcons.length];
            return (
              <RevealOnScroll key={i} delay={i * 0.1}>
                <Card className="glass text-center h-full">
                  <CardContent className="pt-8 pb-8 flex flex-col items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        i % 2 === 0
                          ? "bg-[#6c5ce7]/10 text-[#6c5ce7]"
                          : "bg-[#00cec9]/10 text-[#00cec9]"
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-display font-semibold text-white">
                      {value}
                    </h3>
                  </CardContent>
                </Card>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
