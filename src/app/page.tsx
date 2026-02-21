'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  Braces,
  Bug,
  Check,
  Code2,
  Cpu,
  FileCode,
  Gauge,
  GitFork,
  Heart,
  Layers,
  MessageSquare,
  Network,
  Package,
  Shield,
  Star,
  Terminal,
  X,
} from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

// Update this import to match your actual logo asset path
import evmLogo from '@/assets/evm-tooling-logo.png'
import ThemeSwitcher from '@/components/ThemeSwitcher'

// Import your Header/Footer components or remove if not applicable
// import Header from "@/components/Header";
// import Footer from "@/components/Footer";

/* ── Animation variants ── */
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.07,
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  }),
}

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

/* ── Data ── */
const problems = [
  {
    text: 'Fragmented ecosystem — every project re-implements ABI parsing, tx decoding, and RPC boilerplate',
  },
  {
    text: 'Frontend-first bias — most EVM libraries are designed for dApps, not backend services or indexers',
  },
  {
    text: 'Poor type safety — manual type casting, missing error types, and inconsistent APIs across packages',
  },
]

const solutions = [
  {
    text: 'Unified packages — consistent, composable tools for every common EVM development pattern',
  },
  {
    text: 'Backend-first — designed for server-side workflows, CLI pipelines, and high-throughput indexing',
  },
  {
    text: 'Fully typed — end-to-end TypeScript with generated types, rich errors, and comprehensive docs',
  },
]

const tools = [
  {
    title: 'ABI Utils',
    desc: 'Parse, validate, and generate type-safe bindings from any contract ABI. Supports proxy resolution and interface merging.',
    icon: FileCode,
    gradient: 'from-teal-500/20 to-emerald-500/10',
  },
  {
    title: 'Decoder',
    desc: 'Decode transaction calldata, event logs, traces, and revert reasons with automatic ABI resolution.',
    icon: Braces,
    gradient: 'from-cyan-500/20 to-teal-500/10',
  },
  {
    title: 'RPC Client',
    desc: 'Lightweight JSON-RPC client with automatic retries, request batching, and multi-chain routing.',
    icon: Network,
    gradient: 'from-sky-500/20 to-cyan-500/10',
  },
  {
    title: 'Gas Analyzer',
    desc: 'Profile gas usage, estimate costs across networks, and surface optimization opportunities.',
    icon: Gauge,
    gradient: 'from-emerald-500/20 to-green-500/10',
  },
  {
    title: 'Toolkit CLI',
    desc: 'Command-line interface for decoding, querying, scaffolding, and debugging on-chain data.',
    icon: Terminal,
    gradient: 'from-teal-600/20 to-teal-400/10',
  },
  {
    title: 'Common',
    desc: 'Shared types, chain configurations, constants, and utility functions used across all packages.',
    icon: Package,
    gradient: 'from-slate-500/20 to-slate-400/10',
  },
]

const features = [
  {
    icon: Code2,
    title: 'Type-Safe Bindings',
    desc: 'Auto-generated TypeScript types from ABIs',
  },
  {
    icon: Shield,
    title: 'Battle-Tested',
    desc: 'Tested against real mainnet transaction data',
  },
  {
    icon: Cpu,
    title: 'High Performance',
    desc: 'Optimized for high-throughput indexing',
  },
  {
    icon: Layers,
    title: 'Multi-Chain',
    desc: 'Any EVM chain — L1s, L2s, testnets',
  },
  {
    icon: Package,
    title: 'Modular',
    desc: 'Install only the packages you need',
  },
  {
    icon: GitFork,
    title: 'Open Source',
    desc: 'MIT licensed, contributions welcome',
  },
]

const chains = [
  { name: 'Ethereum', color: '#627EEA' },
  { name: 'Base', color: '#0052FF' },
  { name: 'Arbitrum', color: '#28A0F0' },
  { name: 'Optimism', color: '#FF0420' },
  { name: 'Polygon', color: '#8247E5' },
  { name: 'Avalanche', color: '#E84142' },
]

export default function Home() {
  const [activeTab, setActiveTab] = useState<'problem' | 'solution'>('problem')
  const { scrollYProgress } = useScroll()
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.97])

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* ═══════════════════════════════════════════════
          NAV — glass morphism, floating
      ═══════════════════════════════════════════════ */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl border-b border-border/60 bg-background/80 transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 h-16">
          <div className="flex items-center gap-3">
            <Image
              src={evmLogo}
              alt="EVM Tooling"
              width={32}
              height={32}
              className="rounded-lg"
            />
            <span className="text-lg font-bold tracking-tight text-foreground">
              EVM Tooling
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href="#tools"
              className="text-sm hidden md:block text-muted-foreground hover:text-foreground transition-colors"
            >
              Tools
            </a>
            <a
              href="#features"
              className="text-sm hidden md:block text-muted-foreground hover:text-foreground transition-colors"
            >
              Features
            </a>
            <a
              href="#packages"
              className="text-sm hidden md:block text-muted-foreground hover:text-foreground transition-colors"
            >
              Packages
            </a>
            <a
              href="https://github.com/evm-tooling"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              GitHub
            </a>
            <ThemeSwitcher />
            <a
              href="#get-started"
              className="text-sm font-medium px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-all"
            >
              Get Started
            </a>
          </div>
        </div>
      </nav>

      {/* ═══════════════════════════════════════════════
          HERO — centered, bold typography, floating logo
      ═══════════════════════════════════════════════ */}
      <motion.section
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative overflow-hidden py-32 lg:py-44"
      >
        {/* Background glow orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full opacity-20 blur-[120px]"
            style={{ background: 'hsl(172, 66%, 40%)' }}
          />
          <div
            className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-15 blur-[100px]"
            style={{ background: 'hsl(190, 80%, 42%)' }}
          />
        </div>

        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div
              variants={fadeUp}
              custom={0}
              className="flex justify-center mb-8"
            >
              <div className="relative">
                <Image
                  src={evmLogo}
                  alt=""
                  width={80}
                  height={80}
                  className="rounded-2xl shadow-2xl"
                />
                <div
                  className="absolute inset-0 rounded-2xl opacity-40 blur-xl"
                  style={{ background: 'hsl(172, 66%, 40%)' }}
                />
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              custom={1}
              className="inline-flex items-center gap-2 text-xs font-semibold rounded-full px-4 py-1.5 mb-8 border border-primary/30 bg-primary/10 text-primary"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Open Source · MIT License
            </motion.div>

            <motion.h1
              variants={fadeUp}
              custom={2}
              className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.9] text-foreground"
            >
              Build better on
              <br />
              <span
                className="text-transparent bg-clip-text"
                style={{
                  backgroundImage:
                    'linear-gradient(135deg, hsl(172,66%,40%), hsl(190,80%,42%))',
                }}
              >
                Ethereum
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              custom={3}
              className="mt-8 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed text-foreground-secondary"
            >
              Open-source developer tools for the EVM ecosystem. Decode
              transactions, parse ABIs, and interact with any chain — built for
              backend developers who need reliability at scale.
            </motion.p>

            <motion.div
              variants={fadeUp}
              custom={4}
              className="mt-10 flex flex-wrap justify-center gap-4"
            >
              <a
                href="#get-started"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white transition-all hover:scale-[1.03] hover:shadow-lg hover:shadow-primary/25"
                style={{
                  background:
                    'linear-gradient(135deg, hsl(172,66%,40%), hsl(190,80%,42%))',
                }}
              >
                Get Started <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/evm-tooling"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold border border-border text-foreground hover:bg-accent transition-colors"
              >
                <Star className="w-4 h-4" /> Star on GitHub
              </a>
            </motion.div>

            {/* Chain ticker */}
            <motion.div
              variants={fadeUp}
              custom={5}
              className="mt-14 flex flex-wrap justify-center gap-3"
            >
              {chains.map((c) => (
                <span
                  key={c.name}
                  className="inline-flex items-center gap-2 text-xs font-medium rounded-full px-4 py-2 border border-border bg-card text-muted-foreground"
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: c.color }}
                  />
                  {c.name}
                </span>
              ))}
              <span className="inline-flex items-center text-xs font-medium rounded-full px-4 py-2 border border-border bg-card text-muted-foreground">
                + any EVM chain
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </motion.section>

      {/* ═══════════════════════════════════════════════
          WHY — asymmetric layout, not tabs
      ═══════════════════════════════════════════════ */}
      <section className="py-28 bg-background-secondary border-y border-border">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.p
              variants={fadeUp}
              custom={0}
              className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-4"
            >
              The Problem & Solution
            </motion.p>
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="text-3xl md:text-5xl font-black tracking-tight text-foreground mb-16"
            >
              Why EVM Tooling exists
            </motion.h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Problems */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h3
                variants={fadeUp}
                custom={0}
                className="text-sm font-bold uppercase tracking-widest mb-6 flex items-center gap-2"
                style={{ color: 'hsl(0, 72%, 55%)' }}
              >
                <X className="w-4 h-4" /> The status quo
              </motion.h3>
              <div className="space-y-4">
                {problems.map((p, i) => (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    custom={i + 1}
                    className="rounded-xl p-5 border border-red-200 bg-red-50 dark:border-red-500/20 dark:bg-red-500/5"
                    style={{}}
                  >
                    <p className="text-sm leading-relaxed text-foreground-secondary">
                      {p.text}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Solutions */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h3
                variants={fadeUp}
                custom={0}
                className="text-sm font-bold uppercase tracking-widest text-primary mb-6 flex items-center gap-2"
              >
                <Check className="w-4 h-4" /> Our approach
              </motion.h3>
              <div className="space-y-4">
                {solutions.map((s, i) => (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    custom={i + 1}
                    className="rounded-xl p-5 border border-primary/20 bg-primary/5"
                  >
                    <p className="text-sm leading-relaxed text-foreground-secondary">
                      {s.text}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          TOOLS — bento grid with varying card sizes
      ═══════════════════════════════════════════════ */}
      <section id="tools" className="py-28 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="mb-16"
          >
            <motion.p
              variants={fadeUp}
              custom={0}
              className="text-xs font-bold uppercase tracking-[0.2em] text-tertiary mb-4"
            >
              Developer Tools
            </motion.p>
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="text-3xl md:text-5xl font-black tracking-tight text-foreground"
            >
              Everything you need
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={2}
              className="mt-4 text-lg text-foreground-secondary max-w-xl"
            >
              Modular packages that cover the full spectrum of EVM backend
              development. Use them together or individually.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {tools.map((tool, i) => (
              <motion.div
                key={tool.title}
                variants={fadeUp}
                custom={i}
                className={`group relative rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 ${
                  i === 0 ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${tool.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                    <tool.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {tool.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-foreground-secondary">
                    {tool.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FEATURES — icon strip, minimal (dark section)
      ═══════════════════════════════════════════════ */}
      <section
        id="features"
        className="py-24"
        style={{
          background: 'hsl(var(--section-dark-bg))',
          borderTop: '1px solid hsl(var(--section-dark-border))',
          borderBottom: '1px solid hsl(var(--section-dark-border))',
        }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.p
              variants={fadeUp}
              custom={0}
              className="text-xs font-bold uppercase tracking-[0.2em] mb-4"
              style={{ color: 'hsl(172, 66%, 55%)' }}
            >
              Why developers choose us
            </motion.p>
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="text-3xl md:text-5xl font-black tracking-tight"
              style={{ color: 'hsl(var(--section-dark-fg))' }}
            >
              Built for production
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
          >
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                variants={fadeUp}
                custom={i}
                className="text-center group"
              >
                <div
                  className="w-14 h-14 mx-auto rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: 'hsl(172, 66%, 40%, 0.15)',
                    border: '1px solid hsl(172, 66%, 40%, 0.2)',
                  }}
                >
                  <f.icon
                    className="w-6 h-6"
                    style={{ color: 'hsl(172, 66%, 55%)' }}
                  />
                </div>
                <h4
                  className="font-bold text-sm mb-1"
                  style={{ color: 'hsl(var(--section-dark-fg))' }}
                >
                  {f.title}
                </h4>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: 'hsl(var(--section-dark-muted))' }}
                >
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          PACKAGES — code-style list
      ═══════════════════════════════════════════════ */}
      <section id="packages" className="py-28 bg-background">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.p
              variants={fadeUp}
              custom={0}
              className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-4"
            >
              NPM Packages
            </motion.p>
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="text-3xl md:text-5xl font-black tracking-tight text-foreground"
            >
              Modular by design
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={2}
              className="mt-4 text-foreground-secondary"
            >
              Install only what you need. Each package is independently
              versioned and tested.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="rounded-2xl border border-border overflow-hidden bg-card"
          >
            {tools.map((pkg, i) => (
              <motion.div
                key={pkg.title}
                variants={fadeUp}
                custom={i}
                className={`flex items-center gap-5 px-6 py-5 transition-colors hover:bg-accent/50 ${
                  i < tools.length - 1 ? 'border-b border-border' : ''
                }`}
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <pkg.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <code className="text-sm font-bold font-mono text-primary">
                    @evm-tooling/{pkg.title.toLowerCase().replace(/\s+/g, '-')}
                  </code>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {pkg.desc}
                  </p>
                </div>
                <span className="text-xs font-mono text-muted-foreground hidden sm:block">
                  npm i
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          CTA — gradient banner
      ═══════════════════════════════════════════════ */}
      <section
        id="get-started"
        className="py-28 relative overflow-hidden"
        style={{
          background:
            'linear-gradient(135deg, hsl(172,66%,38%), hsl(190,80%,38%))',
        }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h2
              variants={fadeUp}
              custom={0}
              className="text-3xl md:text-5xl font-black tracking-tight text-white"
            >
              Start building today
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={1}
              className="mt-4 text-lg text-white/80 max-w-lg mx-auto"
            >
              Install any package and start decoding, querying, or analyzing EVM
              data in minutes.
            </motion.p>
            <motion.div
              variants={fadeUp}
              custom={2}
              className="mt-8 inline-block rounded-xl px-6 py-4 font-mono text-sm bg-black/20 backdrop-blur-sm border border-white/20 text-white"
            >
              <span style={{ color: 'hsl(172, 66%, 80%)' }}>$</span> npm install
              @evm-tooling/decoder
            </motion.div>
            <motion.div
              variants={fadeUp}
              custom={3}
              className="mt-8 flex flex-wrap justify-center gap-4"
            >
              <a
                href="https://github.com/evm-tooling"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold bg-white hover:bg-white/90 transition-all hover:scale-[1.02]"
                style={{ color: 'hsl(172, 66%, 30%)' }}
              >
                View on GitHub <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold border border-white/30 text-white hover:bg-white/10 transition-colors"
              >
                Read the Docs
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          COMMUNITY — two-column, clean
      ═══════════════════════════════════════════════ */}
      <section className="py-24 bg-background border-t border-border">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid lg:grid-cols-[1fr_1.2fr] gap-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.p
                variants={fadeUp}
                custom={0}
                className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-4"
              >
                Community
              </motion.p>
              <motion.h3
                variants={fadeUp}
                custom={1}
                className="text-2xl md:text-4xl font-black tracking-tight text-foreground"
              >
                Get involved
              </motion.h3>
              <motion.p
                variants={fadeUp}
                custom={2}
                className="mt-4 text-foreground-secondary leading-relaxed"
              >
                EVM Tooling is open source and actively maintained. We welcome
                contributions, bug reports, and feature ideas from the
                community.
              </motion.p>
              <motion.div
                variants={fadeUp}
                custom={3}
                className="mt-6 flex flex-wrap gap-3"
              >
                <a
                  href="https://github.com/sponsors/evm-tooling"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-colors"
                >
                  <Heart className="w-4 h-4" /> Sponsor
                </a>
                <a
                  href="https://github.com/evm-tooling"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium border border-border text-foreground hover:bg-accent transition-colors"
                >
                  <Star className="w-4 h-4" /> Star on GitHub
                </a>
              </motion.div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="flex flex-col gap-3"
            >
              {[
                {
                  icon: MessageSquare,
                  title: 'Discussions',
                  desc: 'Ask questions and share ideas',
                  href: 'https://github.com/orgs/evm-tooling/discussions',
                },
                {
                  icon: Bug,
                  title: 'Issues',
                  desc: 'Report bugs or request features',
                  href: 'https://github.com/evm-tooling',
                },
                {
                  icon: BookOpen,
                  title: 'Docs',
                  desc: 'Full documentation and API references',
                  href: '#',
                },
              ].map((item, i) => (
                <motion.a
                  key={item.title}
                  variants={fadeUp}
                  custom={i}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 rounded-xl px-5 py-4 border border-border bg-card transition-all group hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-0.5"
                >
                  <item.icon className="w-5 h-5 shrink-0 text-muted-foreground" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm text-foreground">
                      {item.title}
                    </h4>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0 text-border group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </motion.a>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════════════ */}
      <footer className="py-16 border-t border-border bg-background-secondary">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <Image
                  src={evmLogo}
                  alt="EVM Tooling"
                  width={36}
                  height={36}
                  className="rounded-lg"
                />
                <span className="text-lg font-bold text-foreground">
                  EVM Tooling
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Open Source EVM Developer Tools
              </p>
              <p className="text-xs text-border mt-1">
                Built for the Ethereum ecosystem · MIT License
              </p>
            </div>
            <div className="flex gap-16">
              <div>
                <h5 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-3">
                  Resources
                </h5>
                <ul className="space-y-2 text-sm text-foreground-secondary">
                  <li>
                    <a
                      href="#"
                      className="hover:text-foreground transition-colors"
                    >
                      Documentation
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-foreground transition-colors"
                    >
                      Getting Started
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-foreground transition-colors"
                    >
                      API Reference
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h5 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-3">
                  Community
                </h5>
                <ul className="space-y-2 text-sm text-foreground-secondary">
                  <li>
                    <a
                      href="https://github.com/evm-tooling"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-foreground transition-colors"
                    >
                      GitHub
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-foreground transition-colors"
                    >
                      Discussions
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="hover:text-foreground transition-colors"
                    >
                      Twitter
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border text-center">
            <p className="text-xs text-muted-foreground">
              Released under the MIT License. © {new Date().getFullYear()} EVM
              Tooling
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
