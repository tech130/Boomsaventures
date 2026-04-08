import React from "react";

interface StatItem {
  value: string;
  label: string;
}

const stats: StatItem[] = [
  { value: "200+", label: "Campaigns Managed" },
  { value: "-38%", label: "Cost Per Lead" },
  { value: "6M+", label: "Monthly Reach" },
  { value: "3.2×", label: "Avg. ROAS" },
];

const WhyBoomsa: React.FC = () => {
  return (
    <section className="why-boomsa">
      {/* Hero Row */}
      <div className="hero-row">
        {/* Left: Image Card */}
        <div className="image-card">
          <img
            src="https://placehold.co/705x1058"
            alt="BOOMSA campaign visual"
            className="hero-img"
          />
        </div>

        {/* Right: Text Card */}
        <div className="text-card">
          <div className="badge">Why BOOMSA</div>

          <div className="headline-block">
            <h2 className="headline">
              Built for Scale.
              <br />
              Backed by Data.
            </h2>
            <p className="subtext">
              Every campaign is engineered for measurable growth — from reach to
              revenue. We don't guess. We engineer.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="stats-row">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-item">
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </div>

      <style>{`
        .why-boomsa {
          width: 100%;
          padding: 47px 0;
          display: flex;
          flex-direction: column;
          gap: 40px;
          font-family: 'Poppins', sans-serif;
          box-sizing: border-box;
        }

        /* Hero Row */
        .hero-row {
          display: flex;
          gap: 22px;
          align-items: stretch;
          max-width: 1280px;
          width: 100%;
          margin: 0 auto;
        }

        /* Image Card */
        .image-card {
          flex: 1 1 0;
          border-radius: 43px;
          overflow: hidden;
          background: rgba(255, 255, 255, 0.60);
          min-height: 500px;
          position: relative;
        }

        .hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }

        /* Text Card */
        .text-card {
          flex: 1 1 0;
          background: rgba(255, 255, 255, 0.60);
          border-radius: 40px;
          padding: 25px 51px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 15px;
          box-sizing: border-box;
        }

        .badge {
          display: inline-flex;
          align-items: center;
          padding: 8px;
          background: rgba(19, 19, 19, 0.06);
          border-radius: 8px;
          color: #131313;
          font-size: 16px;
          font-weight: 400;
        }

        .headline-block {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .headline {
          color: #131313;
          font-size: 48px;
          font-weight: 400;
          line-height: 60px;
          margin: 0;
        }

        .subtext {
          max-width: 430px;
          color: rgba(19, 19, 19, 0.60);
          font-size: 20px;
          font-weight: 400;
          line-height: 1.5;
          margin: 0;
        }

        /* Stats Row */
        .stats-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1280px;
          width: 100%;
          margin: 0 auto;
          padding: 0 100px;
          box-sizing: border-box;
        }

        .stat-item {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 2px;
        }

        .stat-value {
          color: #131313;
          font-size: 40px;
          font-weight: 400;
          line-height: 1.2;
        }

        .stat-label {
          color: #131313;
          font-size: 20px;
          font-weight: 400;
        }

        /* Responsive */
        @media (max-width: 900px) {
          .hero-row {
            flex-direction: column;
          }

          .image-card {
            min-height: 300px;
          }

          .text-card {
            padding: 25px 30px;
          }

          .headline {
            font-size: 32px;
            line-height: 44px;
          }

          .subtext {
            font-size: 16px;
          }

          .stats-row {
            padding: 0 30px;
            flex-wrap: wrap;
            gap: 24px;
          }

          .stat-value {
            font-size: 28px;
          }

          .stat-label {
            font-size: 16px;
          }
        }

        @media (max-width: 560px) {
          .stats-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            padding: 0 20px;
          }
        }
      `}</style>
    </section>
  );
};

export default WhyBoomsa;