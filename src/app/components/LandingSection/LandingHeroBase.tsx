"use client";
import React from "react";
import dynamic from "next/dynamic";
import FooterSocials from "@components/FooterSocial";
import GradientBackground from "@components/GradientBackground";

const EthereumLogo = dynamic(() => import("@components/EthereumLogo"), {
  ssr: false,
});

const LandingSectionBase = ({
  title,
  content,
  logoAlt,
}: {
  title: string;
  content: string;
  logoAlt: string;
}) => {
  return (
    <div className="flex w-full md:min-h-[calc(100vh-89px)] overflow-hidden">
      <section className="flex w-full flex-col">
        <div className="flex flex-1">
          <GradientBackground>
            <article className="flex flex-col items-center justify-center text-center w-full p-4 lg:p-8">
              {/* Title Section */}
              <header className="mb-6 max-w-full lg:max-w-[700px]">
                <h1 className="font-incognito font-semibold tracking-tight text-3xl sm:text-5xl leading-tight text-zinc-900 dark:text-white">
                  {title}
                </h1>
                <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {content}
                </p>
              </header>

              {/* Logo Section */}
              <section className="w-full h-64 flex items-center justify-center">
                <EthereumLogo label={logoAlt} />
              </section>

              {/* Link Section */}
              <FooterSocials />
            </article>
          </GradientBackground>
        </div>
        <div className="bg-white w-full shrink-0 dark:bg-[#000] h-[89px]" />
      </section>
    </div>
  );
};

export default LandingSectionBase;
