import Link from 'next/link';

export default function ServiceScopeList({ items }) {
 return <div className="service-scope-list">{items.map((item,index)=><article id={item.id} className="service-scope-row" data-reveal="up" key={item.id || item.title}><span className="service-scope-number">{String(index+1).padStart(2,'0')}</span><h3>{item.title}</h3><div><p>{item.description}</p>{item.href && <Link href={item.href}>Explore {item.title.toLowerCase()} <span aria-hidden="true">↗</span></Link>}</div></article>)}</div>;
}
