import PageHead from '../components/PageHead.jsx';
import Section from '../components/Section.jsx';

export default function About() {
  return (
    <>
      <PageHead eyebrow="About SO" title="Stay Original." intro="Think. Create. Solve." />
      <Section title="Mission">
        <p>To build useful, trustworthy and original products and services, delivered through one ecosystem with shared technology.</p>
        <h2>Long-term vision</h2>
        <p>A single SO identity across web and mobile, with dedicated ventures that each grow at their own pace.</p>
        <p className="hint">Placeholder copy: replace with approved company details and legal entity information (open decision in the blueprint).</p>
      </Section>
    </>
  );
}
