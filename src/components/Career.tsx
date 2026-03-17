import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Business Analyst</h4>
                <h5>Amazon</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Partnering with cross-functional stakeholders to gather business
              requirements and translate them into data-driven analytical solutions,
              improving reporting efficiency by 25% across operations teams.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Scientist</h4>
                <h5>Shepherd Center</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Built Random Forest models on Self-Care and Mobility data achieving
              R² = 0.81, enabling therapists to identify high-risk patients 2 weeks
              earlier. Developed interactive dashboards enhancing clinician insight
              clarity by 40%.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Business Intelligence Engineer</h4>
                <h5>Amazon</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Redesigned 1,000+ lines of SQL workflows reducing runtime by 40%.
              Automated BI dashboards from once-daily to 4× daily dynamic updates,
              cutting decision lag by 80% across 150+ sites. Designed A/B tests
              validated with t-tests and confidence intervals before global rollout.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Scientist</h4>
                <h5>Shepherd Center</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Consolidated 5+ clinical data sources into a unified Digital Twin
              dataset, improving data quality by 40%. Designed a predictive model
              for cognitive fatigue achieving 60% cross-validation accuracy,
              improved by 35% after bias correction.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Engineer</h4>
                <h5>Better Business Bureau</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Led development of a Generative AI solution on BBB complaint data,
              boosting semantic accuracy from 50% to 81%. Ran A/B tests that
              increased AI-generated customer response accuracy from 36% to 77%,
              cutting resolution time by 35%.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Scientist</h4>
                <h5>TDK Electronics</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Conducted product growth and profitability analytics across 80+
              business units, improving identification of high-growth opportunities
              by 15%. Integrated Power BI with Amazon Redshift using RLS.
              Benchmarked ARIMA vs. Random Forest forecasts with 80% accuracy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
