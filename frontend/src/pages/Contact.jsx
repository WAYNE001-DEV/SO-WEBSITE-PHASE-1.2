import PageHead from '../components/PageHead.jsx';
import Section from '../components/Section.jsx';
import EnquiryForm from '../features/enquiry/EnquiryForm.jsx';

export default function Contact() {
  return (
    <>
      <PageHead eyebrow="Contact" title="Work with SO." intro="Send an enquiry to any venture. We will acknowledge it and follow up." />
      <Section><EnquiryForm /></Section>
    </>
  );
}
