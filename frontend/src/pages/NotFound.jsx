import { Link } from 'react-router-dom';
import PageHead from '../components/PageHead.jsx';

export default function NotFound() {
  return (<><PageHead eyebrow="404" title="Page not found." /><div className="container"><Link className="btn" to="/">Back home</Link></div></>);
}
