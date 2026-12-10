import type { Metadata } from "next";
import { CtaBlock } from "@/components/blocks/CtaBlock";
import { FlowLine } from "@/components/blocks/FlowLine";
import { Orbit } from "@/components/blocks/Orbit";
import { SymbolBuild } from "@/components/blocks/SymbolBuild";
import { FadeUp, LineReveal, Stagger, StaggerItem, WordReveal } from "@/components/motion/Reveal";
import { BrowserMockup, DashboardMockup, IntegrationMockup, ShopifyMockup, SopMockup } from "@/components/mockups";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { services } from "@/content/services";
import { StyleguideChips } from "./StyleguideChips";

export const metadata: Metadata = {
  title: "Component library",
  robots: { index: false, follow: false },
};

function Label({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <p className={`mb-6 font-mono text-[11px] tracking-[0.2em] uppercase ${dark ? "text-cream/50" : "text-ink-label"}`}>
      {children}
    </p>
  );
}

/**
 * Internal review page for the phase 2 component library. Not linked from the
 * site and not indexed. Remove or keep behind a flag before launch.
 */
export default function Styleguide() {
  return (
    <>
      <section data-theme="light" className="section-pad bg-cream">
        <div className="site-container space-y-20">
          <SectionHeader
            as="h1"
            eyebrow="Internal / Phase 2"
            title={
              <>
                Component <span className="text-orange-text">library.</span>
              </>
            }
            intro="Every shared component on cream and charcoal. Scroll slowly to see the reveals and mockup animations."
          />

          <div>
            <Label>Buttons on cream (primary is magnetic)</Label>
            <div className="flex flex-wrap gap-3">
              <Button href="/contact" arrow>
                Start a Project
              </Button>
              <Button href="/services">Explore Our Services</Button>
              <Button href="/contact" variant="secondary">
                Let&apos;s Talk
              </Button>
              <Button href="/contact" variant="secondary" arrow>
                See our approach
              </Button>
            </div>
          </div>

          <div>
            <Label>Chips (static and toggle)</Label>
            <div className="flex flex-wrap gap-2">
              <Chip>Website</Chip>
              <Chip active>Shopify</Chip>
            </div>
            <StyleguideChips />
          </div>

          <div>
            <Label>Cards on cream (white) and service cards</Label>
            <div className="grid gap-4 md:grid-cols-3">
              <Card tone="white">
                <p className="display text-[17px]">White card</p>
                <p className="mt-3 text-ink-body">For use on cream sections.</p>
              </Card>
              <ServiceCard service={services[0]} index={0} tone="white" />
              <ServiceCard service={services[1]} index={1} tone="white" />
            </div>
          </div>

          <div>
            <Label>Reveals: LineReveal, WordReveal, Stagger</Label>
            <LineReveal as="h2" className="display max-w-[900px] text-h2">
              More than technology. A better way to run your <span className="text-orange-text">business.</span>
            </LineReveal>
            <WordReveal as="p" className="mt-6 max-w-[560px] text-[18px] text-ink-body">
              Words rise one after another when the paragraph scrolls into view.
            </WordReveal>
            <Stagger as="ul" className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-5">
              {services.map((s) => (
                <StaggerItem as="li" key={s.slug} className="rounded-2xl bg-white p-5 text-[14px] font-semibold">
                  {s.short}
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <section data-theme="light" className="section-pad border-t border-ink/10 bg-cream">
        <div className="site-container grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Label>Orbit (light, interactive)</Label>
            <p className="max-w-[420px] text-ink-body">
              Rings draw in, rotate at 60s, 44s and 30s, chips stay upright, the highlight travels Website, Shopify,
              Integrations, Dashboards, SOPs. Move the mouse to tilt.
            </p>
          </div>
          <Orbit className="mx-auto" />
        </div>
        <div className="site-container mt-24">
          <Label>Flow line (in sync with the orbit highlight)</Label>
          <FlowLine />
        </div>
      </section>

      <section data-theme="dark" className="section-pad bg-charcoal text-cream">
        <div className="site-container space-y-20">
          <SectionHeader
            theme="dark"
            eyebrow="Services / 05"
            title="Everything your business needs to work smarter."
            link={{ label: "All services", href: "/services" }}
          />

          <div>
            <Label dark>Service cards on charcoal (hover: lift, icon draw, border trace)</Label>
            <div className="grid gap-4 md:grid-cols-6">
              {services.map((s, i) => (
                <ServiceCard
                  key={s.slug}
                  service={s}
                  index={i}
                  tone={i < 2 ? "dark" : "light"}
                  size={i < 2 ? "lg" : "md"}
                  className={i < 2 ? "md:col-span-3" : "md:col-span-2"}
                />
              ))}
            </div>
          </div>

          <div>
            <Label dark>Buttons on charcoal</Label>
            <div className="flex flex-wrap gap-3">
              <Button href="/contact" arrow>
                Start a Project
              </Button>
              <Button href="/contact" variant="secondary-dark">
                Get in Touch
              </Button>
            </div>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Orbit theme="dark" size={520} interactive={false} className="mx-auto" />
            <div>
              <Label dark>Orbit (dark) and symbol build</Label>
              <div className="flex items-end gap-10">
                <SymbolBuild ground="dark" height={96} />
                <SymbolBuild ground="dark" height={48} />
                <SymbolBuild ground="dark" height={24} />
              </div>
            </div>
          </div>

          <FlowLine theme="dark" />
        </div>
      </section>

      <section data-theme="light" className="section-pad bg-cream">
        <div className="site-container">
          <SectionHeader eyebrow="Mockups / light" title="Built in code, themed with tokens." />
          <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <FadeUp>
              <Label>Browser (website)</Label>
              <BrowserMockup />
            </FadeUp>
            <FadeUp delay={0.1}>
              <Label>Shopify store</Label>
              <ShopifyMockup />
            </FadeUp>
            <FadeUp>
              <Label>Dashboard</Label>
              <DashboardMockup />
            </FadeUp>
            <FadeUp delay={0.1}>
              <Label>Integration flow</Label>
              <IntegrationMockup />
            </FadeUp>
            <FadeUp>
              <Label>SOP checklist</Label>
              <SopMockup />
            </FadeUp>
          </div>
        </div>
      </section>

      <section data-theme="dark" className="section-pad bg-charcoal text-cream">
        <div className="site-container">
          <SectionHeader theme="dark" eyebrow="Mockups / dark" title="The same mockups on charcoal." />
          <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <BrowserMockup theme="dark" />
            <ShopifyMockup theme="dark" />
            <DashboardMockup theme="dark" />
            <IntegrationMockup theme="dark" />
            <SopMockup theme="dark" />
          </div>
        </div>
      </section>

      <CtaBlock divider />
      <CtaBlock
        variant="orange"
        title="The orange band variant, for when charcoal would sit next to charcoal."
        body="At most one full orange band per page."
      />
    </>
  );
}
