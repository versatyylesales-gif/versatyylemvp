'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function EditorWarsLanding() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "What is Editor Wars?",
      answer: "Editor Wars is a 72-hour video editing competition where you create the most fire edit using a provided song. Compete against other editors, get community feedback, and win prizes."
    },
    {
      question: "Do I need to pay to enter?",
      answer: "Entry is $10. Winner takes 70% of the prize pool. The more people enter, the bigger the pot. Your entry fee is your stake in the game."
    },
    {
      question: "What software can I use?",
      answer: "Any editing software you want. Premiere, After Effects, DaVinci, CapCut, Final Cut—whatever you use to create bangers."
    },
    {
      question: "How is the winner decided?",
      answer: "Community voting. Every participant rates submissions 1-5 stars and must leave constructive critique. Highest average score wins."
    },
    {
      question: "What if I'm a beginner?",
      answer: "Perfect. This is how you level up. You'll get real feedback from real editors. Some of the best growth comes from competition pressure."
    },
    {
      question: "When does the next war start?",
      answer: "Wars run weekly. Join the Discord to get notified when the next one drops. Don't miss the deadline—late entries aren't accepted."
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-black to-purple-900 opacity-80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/20 via-transparent to-transparent" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-500/20 border border-indigo-500/30 mb-8">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2" />
              <span className="text-sm font-medium text-indigo-200">Next war starts soon</span>
            </div>

            {/* Main headline */}
            <h1 className="text-5xl sm:text-7xl font-black tracking-tight mb-6">
              <span className="block">EDITOR</span>
              <span className="block bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                WARS
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl sm:text-2xl text-gray-300 max-w-2xl mx-auto mb-10">
              72 hours. One song. Prove you're the best editor in the room.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="https://discord.gg/YOUR-INVITE-CODE"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-lg rounded-lg transition-all hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/25"
              >
                Enter War — $10
              </a>
              <a
                href="https://discord.gg/YOUR-INVITE-CODE"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold text-lg rounded-lg border border-white/20 transition-all"
              >
                Join Discord
              </a>
            </div>

            {/* Social proof */}
            <p className="mt-8 text-sm text-gray-500">
              70+ editors already in the community
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 sm:py-28 bg-gray-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">
            How It Works
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="relative">
              <div className="flex items-center justify-center w-12 h-12 bg-indigo-600 rounded-full text-xl font-bold mb-6">
                1
              </div>
              <h3 className="text-xl font-bold mb-3">Pay & Join</h3>
              <p className="text-gray-400">
                Drop $10 to enter. Get access to the war channel on Discord. You're in.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="flex items-center justify-center w-12 h-12 bg-indigo-600 rounded-full text-xl font-bold mb-6">
                2
              </div>
              <h3 className="text-xl font-bold mb-3">Create Your Edit</h3>
              <p className="text-gray-400">
                You get 72 hours and one song. Create the hardest edit you can. No excuses.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="flex items-center justify-center w-12 h-12 bg-indigo-600 rounded-full text-xl font-bold mb-6">
                3
              </div>
              <h3 className="text-xl font-bold mb-3">Vote & Win</h3>
              <p className="text-gray-400">
                Community votes. Highest rated edit takes the pot. Real feedback included.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 sm:py-28 bg-black">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">
            The 72-Hour Timeline
          </h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500" />

            <div className="space-y-12 md:space-y-0">
              {/* Day 1 */}
              <div className="md:grid md:grid-cols-2 md:gap-8 relative">
                <div className="md:text-right md:pr-12 mb-4 md:mb-0">
                  <div className="inline-block px-3 py-1 bg-indigo-500/20 rounded-full text-indigo-400 text-sm font-medium mb-2">
                    Hour 0
                  </div>
                  <h3 className="text-xl font-bold">War Begins</h3>
                  <p className="text-gray-400 mt-2">
                    Song drops. Clock starts. Get to work.
                  </p>
                </div>
                <div className="hidden md:block" />
              </div>

              {/* Day 2 */}
              <div className="md:grid md:grid-cols-2 md:gap-8 relative md:pt-16">
                <div className="hidden md:block" />
                <div className="md:pl-12">
                  <div className="inline-block px-3 py-1 bg-purple-500/20 rounded-full text-purple-400 text-sm font-medium mb-2">
                    Hour 48
                  </div>
                  <h3 className="text-xl font-bold">Halfway Check</h3>
                  <p className="text-gray-400 mt-2">
                    24 hours left. Time to lock in and finish strong.
                  </p>
                </div>
              </div>

              {/* Day 3 */}
              <div className="md:grid md:grid-cols-2 md:gap-8 relative md:pt-16">
                <div className="md:text-right md:pr-12 mb-4 md:mb-0">
                  <div className="inline-block px-3 py-1 bg-pink-500/20 rounded-full text-pink-400 text-sm font-medium mb-2">
                    Hour 72
                  </div>
                  <h3 className="text-xl font-bold">Submissions Close</h3>
                  <p className="text-gray-400 mt-2">
                    Deadline is the deadline. Late = disqualified.
                  </p>
                </div>
                <div className="hidden md:block" />
              </div>

              {/* Voting */}
              <div className="md:grid md:grid-cols-2 md:gap-8 relative md:pt-16">
                <div className="hidden md:block" />
                <div className="md:pl-12">
                  <div className="inline-block px-3 py-1 bg-green-500/20 rounded-full text-green-400 text-sm font-medium mb-2">
                    Hour 72-96
                  </div>
                  <h3 className="text-xl font-bold">Voting Period</h3>
                  <p className="text-gray-400 mt-2">
                    24 hours to vote and critique. Winner announced after.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prizes */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-gray-950 to-black">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-6">
            What You Win
          </h2>
          <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
            More entries = bigger pot. Plus sponsor prizes for the winner.
          </p>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* Cash Prize */}
            <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-2xl p-8">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="text-2xl font-bold mb-2">70% of Prize Pool</h3>
              <p className="text-gray-400">
                Winner takes 70% of all entry fees. 10 entries = $70. 50 entries = $350. The math is simple.
              </p>
            </div>

            {/* Sponsor Prize */}
            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-2xl p-8">
              <div className="text-4xl mb-4">🎁</div>
              <h3 className="text-2xl font-bold mb-2">Sponsor Prizes</h3>
              <p className="text-gray-400">
                Products and resources from our sponsors. Current sponsor: 15K+ editor with exclusive assets.
              </p>
            </div>
          </div>

          {/* Exposure callout */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center px-6 py-3 bg-white/5 rounded-full border border-white/10">
              <span className="text-gray-300">
                Winners get featured to our community of 70+ editors
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* The Rules */}
      <section className="py-20 sm:py-28 bg-black">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">
            The Rules
          </h2>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <h3 className="font-bold text-lg">Use the provided song</h3>
                <p className="text-gray-400">Every editor uses the same song. This is about skill, not music selection.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <h3 className="font-bold text-lg">Submit before the deadline</h3>
                <p className="text-gray-400">72 hours. Not 72 hours and 1 minute. Late submissions are disqualified.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <h3 className="font-bold text-lg">Original work only</h3>
                <p className="text-gray-400">No stealing other people's edits. Templates and presets are fine. Plagiarism = ban.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <h3 className="font-bold text-lg">Vote honestly</h3>
                <p className="text-gray-400">Rate based on quality, not friendship. Written critique required for every vote.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-sm font-bold">
                5
              </div>
              <div>
                <h3 className="font-bold text-lg">Respect the community</h3>
                <p className="text-gray-400">We're all here to get better. Keep feedback constructive. No toxicity.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-28 bg-gray-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">
            Questions
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-white/10 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-white/5 transition-colors"
                >
                  <span className="font-semibold">{faq.question}</span>
                  <svg
                    className={`w-5 h-5 transition-transform ${openFaq === index ? 'rotate-180' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4 text-gray-400">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-black to-indigo-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-5xl font-bold mb-6">
            Ready to Prove Yourself?
          </h2>
          <p className="text-xl text-gray-400 mb-10">
            Stop watching from the sidelines. Enter the war.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://discord.gg/YOUR-INVITE-CODE"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-lg rounded-lg transition-all hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/25"
            >
              Enter War — $10
            </a>
          </div>

          <p className="mt-8 text-sm text-gray-500">
            Join 70+ editors already competing
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-black border-t border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-gray-500 text-sm">
              Editor Wars by{' '}
              <a href="#" className="text-indigo-400 hover:text-indigo-300">
                Versatyyle
              </a>
            </div>
            <div className="flex gap-6">
              <a
                href="https://discord.gg/YOUR-INVITE-CODE"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-white transition-colors"
              >
                Discord
              </a>
              <Link href="/" className="text-gray-500 hover:text-white transition-colors">
                All Wars
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
