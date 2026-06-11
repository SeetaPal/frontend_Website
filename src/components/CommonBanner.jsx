import React from "react";
import { Link } from "react-router-dom";



function CommonBanner({ title, breadcrumbs = [] }) {
  return (
    <section className="commonBanner">
      <div className="commonBanner_content">
        <h1>{title}</h1>

        <div className="commonBanner_breadcrumb">
  {breadcrumbs.map((item, index) => (
    <React.Fragment key={index}>
      {item.path ? (
        <Link to={item.path}>{item.label}</Link>
      ) : (
        <span className="current">{item.label}</span>
      )}

      {index < breadcrumbs.length - 1 && (
        <span className="separator">&gt;</span>
      )}
    </React.Fragment>
  ))}
</div>

       {/* <div className="commonBanner_breadcrumb">
  {breadcrumbs.map((item, index) => (
    <React.Fragment key={index}>
      {item.path ? (
        <Link to={item.path}>{item.label}</Link>
      ) : (
        <span className="current">{item.label}</span>
      )}

      {index < breadcrumbs.length - 1 && (
        <span className="separator">&gt;</span>
      )}
    </React.Fragment>
  ))}
</div> */}
      </div>
    </section>
  );
}

export default CommonBanner;