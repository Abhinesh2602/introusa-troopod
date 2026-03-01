import {
  ABTestingFlow,
  AuditFlowCTA,
  BeforeAfterTransformation,
  CaseStudyLayout,
  CaseStudySection,
  ConversionLeakageFunnel,
  EngagementModels,
  FixItChecklist,
  GrowthArchitecture,
  HeroSection,
  ImpactInsights,
  IntelligenceInfra,
  TransformationStats
} from '@/components/troopod';
import { bombayShavingCompanyCaseStudy as data } from '@/case-studies/bombay-shaving-company/data';

export default function BombayShavingCompanyCaseStudyTemplate() {
  return (
    <CaseStudyLayout
      brand={data.brand}
      intro="VC-grade growth narrative and conversion architecture for modern D2C scaling teams."
    >
      <CaseStudySection>
        <HeroSection
          headline={data.hero.headline}
          subheadline={data.hero.subheadline}
          credibilityLine={data.hero.credibilityLine}
        />
      </CaseStudySection>

      <CaseStudySection>
        <ConversionLeakageFunnel {...data.funnel} />
      </CaseStudySection>

      <CaseStudySection>
        <GrowthArchitecture pillars={data.growthPillars} />
      </CaseStudySection>

      <CaseStudySection>
        <ABTestingFlow />
      </CaseStudySection>

      <CaseStudySection>
        <BeforeAfterTransformation
          beforeImage={data.beforeAfter.beforeImage}
          afterImage={data.beforeAfter.afterImage}
          metrics={data.beforeAfter.metrics}
        />
      </CaseStudySection>

      <CaseStudySection>
        <TransformationStats stats={data.transformationStats} />
      </CaseStudySection>

      <CaseStudySection>
        <ImpactInsights
          before={data.impactInsights.before}
          after={data.impactInsights.after}
          impactMetrics={data.impactInsights.impactMetrics}
        />
      </CaseStudySection>

      <CaseStudySection>
        <FixItChecklist items={data.checklistItems} />
      </CaseStudySection>

      <CaseStudySection>
        <IntelligenceInfra systems={data.intelligenceInfra} />
      </CaseStudySection>

      <CaseStudySection>
        <EngagementModels plans={data.engagementModels} />
      </CaseStudySection>

      <CaseStudySection>
        <AuditFlowCTA
          title={data.auditFlowCTA.title}
          subtitle={data.auditFlowCTA.subtitle}
          steps={data.auditFlowCTA.steps}
          primaryCta={data.auditFlowCTA.primaryCta}
          primaryHref={data.auditFlowCTA.primaryHref}
          secondaryCta={data.auditFlowCTA.secondaryCta}
          secondaryHref={data.auditFlowCTA.secondaryHref}
        />
      </CaseStudySection>

      <CaseStudySection>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Brand-Specific Data Snapshot</p>
          <h3 className="mt-2 font-heading text-2xl font-bold">Bombay Shaving Company Growth Delta</h3>
          <p className="mt-3 text-sm text-muted">{data.problemStatement}</p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-line bg-white p-5">
              <h4 className="font-heading text-lg font-semibold">Metrics Before</h4>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {data.metricsBefore.map((metric) => (
                  <li key={metric.label}>
                    <span className="font-semibold text-text">{metric.label}:</span> {metric.value}
                  </li>
                ))}
              </ul>
            </article>
            <article className="rounded-2xl border border-line bg-white p-5">
              <h4 className="font-heading text-lg font-semibold">Metrics After</h4>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {data.metricsAfter.map((metric) => (
                  <li key={metric.label}>
                    <span className="font-semibold text-text">{metric.label}:</span> {metric.value}
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <article className="rounded-2xl border border-line bg-white p-5 md:col-span-2">
              <h4 className="font-heading text-lg font-semibold">Solution Architecture</h4>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {data.solution.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </article>
            <article className="rounded-2xl border border-line bg-white p-5">
              <h4 className="font-heading text-lg font-semibold">Key Wins</h4>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {data.keyWins.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </article>
          </div>

          <article className="mt-4 rounded-2xl border border-line bg-text p-5 text-white">
            <p className="text-sm text-white/90">“{data.testimonial.quote}”</p>
            <p className="mt-3 text-xs uppercase tracking-[0.12em] text-white/70">
              {data.testimonial.name} | {data.testimonial.role}
            </p>
          </article>

          <div className="mt-6 rounded-2xl border border-line bg-white p-5">
            <h4 className="font-heading text-lg font-semibold">Growth Chart Data</h4>
            <div className="mt-4 flex items-end gap-2">
              {data.growthChartData.map((point) => (
                <div key={point.month} className="flex flex-1 flex-col items-center gap-2">
                  <div className="w-full rounded-t-md bg-accent" style={{ height: `${point.revenueIndex / 3}px` }} />
                  <p className="text-xs text-muted">{point.month}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CaseStudySection>
    </CaseStudyLayout>
  );
}
