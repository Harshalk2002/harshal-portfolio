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
            <ul className="career-list">
              <li>Partnering with cross-functional stakeholders to gather business requirements and translate them into data-driven analytical solutions, improving reporting efficiency by 25% across operations teams.</li>
            </ul>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Scientist</h4>
                <h5>Shepherd Center</h5>
              </div>
              <h3>Aug – Dec 2025</h3>
            </div>
            <ul className="career-list">
              <li>Cleaned and merged 3,000+ ABI patient NOMS and encounter records (Stroke &amp; TBI) using Python and SQL, improving data accuracy to 98% for reliable rehabilitation analysis.</li>
              <li>Developed interactive dashboards visualizing therapy intensity, payer mix, and recovery outcomes, enhancing clinician insight clarity by 40% and informing weekly review discussions.</li>
              <li>Built Random Forest models on Self-Care and Mobility data to predict patient improvement, achieving R² = 0.81 and enabling therapists to identify high-risk patients 2 weeks earlier.</li>
            </ul>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Business Intelligence Engineer</h4>
                <h5>Amazon</h5>
              </div>
              <h3>May – Aug 2025</h3>
            </div>
            <ul className="career-list">
              <li>Redesigned 1,000+ lines of SQL workflows (recursive CTEs, schema remapping, window functions), reducing runtime by 40% and enabling scalable workforce analytics across 150+ sites.</li>
              <li>Designed and optimized ETL workflows in SQL + Python on Amazon Redshift within the AWS ecosystem (ingest → transform → validate), adding schema checks that reduced refresh failures and lifted data reliability.</li>
              <li>Automated BI dashboards by shifting from once-daily static refreshes to 4× daily dynamic updates, giving leaders at 150+ sites near real-time workforce visibility and cutting decision lag by 80%.</li>
              <li>Partnered with cross-functional teams in Agile sprints to implement a standardized reporting framework, reducing reporting errors by 30%.</li>
              <li>Designed and executed A/B tests on refresh strategies (1× vs 4× daily), using t-tests and confidence intervals to validate decision-lag reductions and staffing accuracy gains before global rollout.</li>
              <li>Integrated AI forecasting models (time-series, pattern recognition) into dashboards, providing 2-week early warnings on staffing risks.</li>
            </ul>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Scientist</h4>
                <h5>Shepherd Center</h5>
              </div>
              <h3>Jan – Apr 2025</h3>
            </div>
            <ul className="career-list">
              <li>Consolidated 5+ clinical data sources into a unified Digital Twin dataset, improving data quality by 40% to support predictive simulations for treatment outcomes.</li>
              <li>Designed a predictive model for cognitive fatigue (MFIS scores), achieving 60% cross-validation accuracy and improving by 35% after bias correction, optimizing treatment resource allocation.</li>
              <li>Applied A/B testing and statistical validation (t-tests, regression diagnostics) to compare treatment cohorts and confirm MFIS improvement drivers; reported confidence intervals to clinicians before adjustments.</li>
              <li>Built and deployed a Power BI dashboard for real-time simulations, then facilitated clinician workshops translating outputs into care pathways, reducing testing time by 30% and aligning analytics with financial strategy.</li>
            </ul>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Engineer</h4>
                <h5>Better Business Bureau</h5>
              </div>
              <h3>Aug – Dec 2024</h3>
            </div>
            <ul className="career-list">
              <li>Led the development of a Generative AI solution on BBB complaint data, boosting semantic accuracy from 50% → 81%, significantly improving consistency and trust in automated communications.</li>
              <li>Automated complaint classification and routing through AI-driven workflows, reducing manual interventions and cutting resolution time by 35%, translating into measurable cost savings.</li>
              <li>Designed and ran A/B tests (stratified sampling, chi-square, significance thresholds) that increased AI-generated customer response accuracy from 36% → 77%, verifying routing precision and boosting customer satisfaction outcomes.</li>
              <li>Performed a cost-benefit analysis of automation adoption, quantifying staff-hour reductions and financial savings, which informed support operations budgeting and strategy.</li>
            </ul>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Scientist</h4>
                <h5>TDK Electronics</h5>
              </div>
              <h3>Jul 2023 – Jul 2024</h3>
            </div>
            <ul className="career-list">
              <li>Conducted product growth and profitability analytics across 80+ business units, improving identification of high-growth opportunities by 15% and enhancing resource allocation efficiency by 20%.</li>
              <li>Integrated Power BI with Amazon Redshift using Row-Level Security (RLS), ensuring secure and compliant reporting access.</li>
              <li>Assembled a Power BI model fed by scheduled SQL/Python ETL transformations; standardized dimensional tables and measures (DAX) to create a single source of truth for unit economics.</li>
              <li>Benchmarked ARIMA vs. Random Forest forecasts with 80% accuracy, simulating A/B testing scenarios and applying hypothesis tests to guide procurement and pricing assumptions.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
