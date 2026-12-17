import PlanButton from './PlanButton';
import PlanRow from './PlanRow';

function Feature({ text }) {
  const suffix = ' — Limited';
  const limited = text.endsWith(suffix);
  return (
    <li>
      <span>
        {limited ? text.slice(0, -suffix.length) : text}
        {limited && <small className="dm-plan-limit">Limited</small>}
      </span>
    </li>
  );
}

export default function ServicePlans({ plans }) {
  return (
    <>
      <div className="dm-plans">
        {plans.tiers.map((plan, index) => (
          <PlanRow key={plan.name} initial={index === 0}>
            <summary>
              <span className="dm-plan-index">0{index + 1}</span>
              <span className="dm-plan-title">
                {plan.name}
                {index === 1 && <small><span aria-hidden="true">★</span> Best Seller</small>}
              </span>
              <span className="dm-plan-price">
                {plan.oldPrice && <small>Starting at <del>{plan.oldPrice}</del></small>}
                <strong>{plan.price}</strong>
              </span>
              <span className="dm-plan-toggle" aria-hidden="true" />
            </summary>
            <div className="dm-plan-body">
              <div className="dm-plan-overview">
                <h3>Best for {plan.audience}</h3>
                <p>{plan.description}</p>
                <PlanButton name={plan.name}>{plan.cta}</PlanButton>
              </div>
              <div className="dm-plan-features">
                <h4>{plan.includes ?? "What's Included"}</h4>
                <ul>{plan.features.map(feature => <Feature key={feature} text={feature} />)}</ul>
              </div>
            </div>
          </PlanRow>
        ))}
      </div>
      <aside className="dm-plan-note" data-reveal="up">
        <div>
          <h3>{plans.heading}</h3>
          {plans.notice ? <ul>{plans.notice.map(line => <li key={line}>{line}</li>)}</ul> : <p>{plans.closing}</p>}
        </div>
        {plans.closing && <PlanButton>Discuss Your Project</PlanButton>}
      </aside>
      <p className="dm-plan-terms">{plans.tiers[2].includes && '* '}{plans.terms}</p>
    </>
  );
}
