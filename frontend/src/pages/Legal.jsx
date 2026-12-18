import { useParams } from 'react-router-dom';
import PageHead from '../components/PageHead.jsx';
import Section from '../components/Section.jsx';
import NotFound from './NotFound.jsx';

const docs = {
  privacy: ['Privacy notice', 'We collect only the information needed to respond to your enquiries and run your account. This is a template: it must be replaced with a POPIA-compliant notice reviewed by a legal professional before launch.'],
  terms: ['Terms of use', 'Template only. Replace with approved terms covering pricing, scope, cancellation and refund arrangements before launch.'],
  accessibility: ['Accessibility', 'SO targets WCAG 2.2 AA: keyboard access, visible focus, semantic HTML, labelled forms and responsive zoom.'],
};

export default function Legal() {
  const { doc } = useParams();
  const d = docs[doc];
  if (!d) return <NotFound />;
  return (<><PageHead eyebrow="Legal" title={d[0]} /><Section><p>{d[1]}</p></Section></>);
}
