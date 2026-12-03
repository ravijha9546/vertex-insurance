import './globals.css';
import Link from 'next/link';
import CallButton from '../components/CallButton';
export const metadata={title:'Vertex Insurance Solution',description:'Explore insurance and home service options.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body><header><nav className="wrap nav"><Link className="brand" href="/">VERTEX<span>INSURANCE SOLUTION</span></Link><div className="links"><Link href="/">Home</Link><Link href="/#services">Services</Link><Link href="/#about">About</Link></div><CallButton/></nav></header><main>{children}</main><footer className="wrap"><strong>Vertex Insurance Solution</strong><p>Insurance and home service inquiries. Availability and eligibility vary. No coverage or service is guaranteed.</p><p>© {new Date().getFullYear()} Vertex Insurance Solution.</p></footer></body></html>}
