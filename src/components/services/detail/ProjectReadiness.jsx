import { serviceGuides } from "@/lib/service-navigation";

export default function ProjectReadiness({ service }) {
 const parent = service.parent || service;
 const guide = service.guide || serviceGuides[parent.slug];
 const title = service.title || service.label;
 const scope = service.scope?.map(([name]) => name) || service.capabilities;
 const sections = [
 ["Your Business & Project Goals", "Help us understand the people this project should serve and the result that matters to your business.", ["Business or brand introduction","Target audience and customer profile", `Your main ${title.toLowerCase()} objective`,"Primary customer action: enquiry, booking, purchase or registration","Existing website, app or campaign, if available"]],
 ["Brand Identity & Visual References","Share the visual direction and brand materials available for this project.",["Brand logo and guidelines","Brand colours and typography preferences","Relevant reference projects and design inspiration","Images, videos and other approved brand assets","Preferred visual direction and accessibility requirements"]],
 ["Content & Project Structure",`Outline the information and deliverables your ${title.toLowerCase()} project needs.`,scope?.slice(0,5) || guide.deliverables],
 ["Features & Technical Requirements","Identify the systems, access and constraints we should review before agreeing the scope.",[...guide.prepare.slice(0,3),"Existing platform accounts and integration documentation","Required permissions, privacy and accessibility constraints"]],
 ["Timeline & Project Priorities","Tell us what needs to happen first so we can propose realistic milestones.",["Preferred launch date","Must-have deliverables and priorities","Important deadlines or business milestones","Estimated project budget","Key decision-maker and feedback contact"]]
 ];

 const previews = ["Your business, audience & main goal", "Logo, brand assets & inspiration", "Pages, information & deliverables", "Platforms, integrations & access", "Launch date, budget & priorities"];
 return <section id="delivery" className="service-guide-section project-readiness" aria-labelledby="delivery-title">
  <div className="readiness-intro">
   <p className="service-eyebrow">02 / BEFORE WE BEGIN</p>
   <h2 id="delivery-title">Let&apos;s get your<br />project ready<span>.</span></h2>
   <p className="readiness-lead">A clear brief. A shared direction.<br />A better start for your project.</p>
   <div className="readiness-context"><span>YOUR PROJECT</span><strong>{title}</strong><p>Five things to talk through. Share what you have; we&apos;ll help with the rest.</p></div>
   <aside className="readiness-note"><span aria-hidden="true">?</span><div><h3>Just an idea? Start there.</h3><p>You don&apos;t need everything ready. We can shape the brief together.</p></div></aside>
  </div>
  <div className="readiness-checklist">
   <div className="readiness-checklist-label"><span>YOUR FIRST-CONVERSATION GUIDE</span><span>05 TOPICS</span></div>
   {sections.map(([heading,description,items],i)=><details className="readiness-topic" name="project-readiness" key={heading} open={i===0}>
    <summary><span className="readiness-number">0{i+1}</span><div><h3>{heading}</h3><p>{previews[i]}</p></div><span className="readiness-toggle" aria-hidden="true" /></summary>
    <div className="readiness-details"><p>{description}</p><ul>{items.map(item=><li key={item}><span aria-hidden="true">?</span>{item}</li>)}</ul></div>
   </details>)}
   <p className="readiness-footnote">Bring what you have. Nothing here is a barrier to getting started.</p>
  </div>
 </section>;
}
