import React from 'react';
import { ResponsiveHoneycomb, Hexagon } from 'react-honeycomb';
import './ClientsPage.css';
import greeley_hansen_logo from '../../assets/logos/greeley_hansen_stacked.png';
import atcs_logo from '../../assets/logos/atcs.png';
import fort_myer_logo from '../../assets/logos/fort_myer.png';
import halo_logo from '../../assets/logos/halo.png';
import hrcp_logo from '../../assets/logos/hrcp.png';
import labella_logo from '../../assets/logos/labella.png';
import county_of_lousia_logo from '../../assets/logos/county_of_lousia.jpeg';
import dcg_logo from '../../assets/logos/dcgcontractor.jpg';
import atkin_logo from '../../assets/logos/atkin.png';
import schnabel_logo from '../../assets/logos/Schnabel-Logo.webp';
import sagres_logo from '../../assets/logos/sagres.png';
import puris_logo from '../../assets/logos/puris.png';
import hdr_logo from '../../assets/logos/hdr.png';
import plan_source_logo from '../../assets/logos/plan_source.png';
import tgm_logo from '../../assets/logos/tgm.png';
import thomson_and_cooke_logo from '../../assets/logos/thompson_and_cooke.jpeg';
import hico_america_logo from '../../assets/logos/hico_america.png';
import kokosing_logo from '../../assets/logos/kokosing.jpeg';
import schnabel_foundations_logo from '../../assets/logos/schnabel.png';
import fay_logo from '../../assets/logos/fay.png';
import kings_masons_logo from '../../assets/logos/kings_mason.png';
import mimar_logo from '../../assets/logos/mimar.png';
import o_berry_logo from '../../assets/logos/o_berry_stacked.png';
import wright_angle_logo from '../../assets/logos/wright_angle.png';
import ardent_logo from '../../assets/logos/ardent.png';
import aero_systems_logo from '../../assets/logos/aero_systems.png';
import ca_murren_logo from '../../assets/logos/ca_murren.png';
import skanska_svg_logo from '../../assets/logos/skanska.svg';
import terracon_logo from '../../assets/logos/terracon.png';
import wmc_logo from '../../assets/logos/wmc.png';
import traylor_logo from '../../assets/logos/traylor.png';
import hensel_phelps_logo from '../../assets/logos/hensel_phelps.png';


const ClientsPage = () => {
  // Function to generate random solid color
  const getRandomColor = () => {
    const colors = [
      '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
      '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9',
      '#F8C471', '#82E0AA', '#F1948A', '#85C1E9', '#D7BDE2',
      '#AED6F1', '#A3E4D7', '#F9E79F', '#D2B4DE', '#A9DFBF',
      '#FAD7A0', '#ABEBC6', '#F5B7B1', '#AED6F1', '#D7DBDD',
      '#F4D03F', '#58D68D', '#EC7063', '#5DADE2', '#AF7AC5',
      '#F8C471', '#82E0AA', '#F1948A', '#85C1E9', '#D7BDE2',
      '#AED6F1', '#A3E4D7', '#F9E79F', '#D2B4DE', '#A9DFBF',
      '#FAD7A0', '#ABEBC6', '#F5B7B1', '#AED6F1', '#D7DBDD'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  // Complete list of actual DGMTS clients with random solid colors
  const clients = [
    { "name": "AECOM", "website": "https://aecom.com/", "bgColor": 'green' },
    { "name": "AERO Systems Engineering", "website": "https://www.aerosys.net/", logo_url: aero_systems_logo, "bgColor": '#bf9b30'},
    { "name": "Aldridge Electric Inc", "website": "https://www.aldridgegroup.com/", "bgColor": 'red' },
    { "name": "Allan Myers", "website": "https://www.allanmyers.com/", "bgColor": 'grey', logo_url:"https://www.ibuildamerica.com/wp-content/uploads/2018/07/Allan-Myers-Corporate-Logo.png"},
    { "name": "Alpha Corporation", "website": "https://www.alphacorporation.com/", logo_url:"https://www.alphacorporation.com/wp-content/uploads/2016/06/Alpha-Corporation-Logo-WEB-120-px.png", "bgColor": 'lightblue'},
    { "name": "Anchor Construction Corporation", "website": "https://anchorconst.com/", "bgColor": getRandomColor() },
    { "name": "Ardent Company LLC", "website": "https://ardentco.com/", logo_url: ardent_logo, "bgColor": getRandomColor()},
    { "name": "ATCS", "website": "https://atcs.com/" ,logo_url: atcs_logo,"bgColor": getRandomColor()},
    { "name": "AtkinsRéalis", "website": "https://www.atkinsrealis.com/" , logo_url: atkin_logo,"bgColor": getRandomColor()},
    { "name": "Black & Veatch", "website": "https://www.bv.com/" ,"bgColor": getRandomColor()},
    { "name": "Branscome Paving Co", "website": "https://branscome.com/" ,"bgColor": getRandomColor()},
    { "name": "C.A. Murren & Sons Co., Inc", "website": "https://camurren.com/" ,"bgColor": getRandomColor(), logo_url: ca_murren_logo},
    { "name": "Capitol Riverfront", "website": "https://www.capitolriverfront.org/" ,"bgColor": getRandomColor()},
    { "name": "Case Architects and Remodelers", "website": "https://www.casedesign.com/", logo_url:"https://www.casedesign.com/wp-content/themes/case-redesign/images/case-logo.svg" ,"bgColor": getRandomColor()},
    { "name": "CES Consulting LLC", "website": "https://ces-consultingllc.com/" ,"bgColor": getRandomColor(), logo_url:"https://ces-consultingllc.com/wp-content/uploads/2023/05/logo.png"},
    { "name": "Chemung Contracting Corporation", "website": "https://www.chemungcontracting.com/" , logo_url:"https://www.chemungcontracting.com/wp-content/uploads/2017/10/Chemung-logo.png","bgColor": getRandomColor()},
    { "name": "Chesapeake Contracting Group", "website": "https://www.ccgmd.com/" ,"bgColor": getRandomColor()},
    { "name": "City of Baltimore", "website": "https://www.baltimorecity.gov/" ,"bgColor": getRandomColor()},
    { "name": "Clark Construction Group, LLC", "website": "https://www.clarkconstruction.com/" ,"bgColor": getRandomColor()},
    { "name": "Concrete General, Inc.", "website": "https://www.concretegeneral.com/" ,"bgColor": getRandomColor(), logo_url:"https://concretegeneral.com/wp-content/uploads/2019/06/home.png"},
    { "name": "County of Louisa", "website": "https://www.louisacounty.gov/", logo_url: county_of_lousia_logo ,"bgColor": getRandomColor()},
    { "name": "CP&Y", "website": "https://www.linkedin.com/company/cp&y-inc" ,"bgColor": getRandomColor(), logo_url:"https://media.licdn.com/dms/image/v2/C560BAQHgbc0CkIG9mA/company-logo_200_200/company-logo_200_200/0/1633101516630/cpy_inc_logo?e=2147483647&v=beta&t=NcsiauSnc-RK2f6ICMftZhZ8I3n-3XEhFW1y_ppumc0"},
    { "name": "DC Water", "website": "https://www.dcwater.com/" ,"bgColor": getRandomColor()},
    { "name": "Delve Underground", "website": "https://delveunderground.com/" , logo_url:"https://delveunderground.com/uploads/fullscreen-landscape/_1200x630_crop_center-center_82_none/Delve-Logo-Placeholder.jpg?mtime=1690477955","bgColor": getRandomColor()},
    { "name": "Development Facilitators, Inc", "website": "https://www.dfiengineering.com/" ,"bgColor": getRandomColor()},
    { "name": "Dominion Construction Group", "website": "https://www.dcgcontractor.com/", logo_url: dcg_logo ,"bgColor": getRandomColor()},
    { "name": "EBA Engineering", "website": "https://ebaengineering.com/" ,"bgColor": getRandomColor()},
    { "name": "ETC", "website": "https://etc-web.com/" , logo_url:"https://www.etc-web.com/wp-content/uploads/logo_etc.png","bgColor": getRandomColor()},
    { "name": "F & R", "website": "https://www.fandr.com/" , logo_url:"https://www.fandr.com/wp-content/uploads/2025/05/Froehling-Robertson-Logo-2-2048x536.png","bgColor": getRandomColor()},
    { "name": "F.H. Paschen", "website": "https://www.fhpaschen.com/" ,"bgColor": getRandomColor()},
    { "name": "FAY", "website": "https://www.shikunusa.com/" ,"bgColor": getRandomColor(), logo_url: fay_logo},
    { "name": "Flippo Construction Company, Inc.", "website": "https://flippo.com/" ,"bgColor": getRandomColor()},
    { "name": "Fort Myer Construction Corp.", "website": "https://fortmyer.us/" , logo_url: fort_myer_logo,"bgColor": getRandomColor()},
    { "name": "Greeley and Hansen", "website": "https://www.greeley-hansen.com/" ,"bgColor": getRandomColor(), logo_url: greeley_hansen_logo},
    { "name": "Grunley Construction Company, Inc.", "website": "https://grunley.com/" ,"bgColor": getRandomColor()},
    { "name": "Haley and Aldrich Inc", "website": "https://www.haleyaldrich.com/" ,"bgColor": getRandomColor(), logo_url:"https://www.haleyaldrich.com/wp-content/themes/_ws/logo.svg"},
    { "name": "Halo Development LLC", "website": "https://www.halo-development.com/", logo_url: halo_logo ,"bgColor": getRandomColor()},
    { "name": "HDR Inc", "website": "https://www.hdrinc.com/", logo_url: hdr_logo ,"bgColor": getRandomColor()},
    { "name": "Hensel Phelps", "website": "https://www.henselphelps.com/", logo_url: hensel_phelps_logo, "bgColor": getRandomColor() },
    { "name": "HICO America", "website": "https://www.hicoamerica.com/" , logo_url: hico_america_logo ,"bgColor": getRandomColor()},
    { "name": "HRCP", "website": null , logo_url: hrcp_logo,"bgColor": getRandomColor()},
    { "name": "JMT", "website": "https://jmt.com/" ,"bgColor": getRandomColor()},
    { "name": "KIEWIT Corporation", "website": "https://www.kiewit.com/" ,"bgColor": getRandomColor()},
    { "name": "Kokosing Construction Company Inc", "website": "https://www.kokosing.biz/", logo_url: kokosing_logo ,"bgColor": getRandomColor()},
    { "name": "Labella Associates", "website": "https://www.labellapc.com/" , logo_url: labella_logo,"bgColor": getRandomColor()},
    { "name": "LANGAN", "website": "https://www.langan.com/" ,"bgColor": getRandomColor()},
    { "name": "Metro Paving Corporation", "website": "https://www.metropaving.net/" , logo_url:"https://www.metropaving.net/mt-content/uploads/2020/02/logo-2_5e4ad126db3fb.png","bgColor": getRandomColor()},
    { "name": "MFO Homes", "website": "https://www.mfocore.com/" , logo_url:"https://img1.wsimg.com/isteam/ip/fcc3241e-4b8f-4fb6-b4b5-e476a4af9f6a/grayscale_transparent_nobuffer.png/:/rs=w:138,h:100,cg:true,m/cr=w:138,h:100/qt=q:95","bgColor": getRandomColor()},
    { "name": "Mimar Architect", "website": "https://mimararchitecture.com/" , logo_url:mimar_logo,"bgColor": getRandomColor()},
    { "name": "Murphy-Puris Corporation", "website": "https://puriscorp.com/" , logo_url:"https://puriscorp.com/wp-content/uploads/2022/11/MPC-Blue-a-PURIS-Company.png","bgColor": getRandomColor()},
    { "name": "O'Berry Engineering, Inc.", "website": null ,"bgColor": getRandomColor(), logo_url: o_berry_logo},
    { "name": "PGH Wong", "website": "https://pghwong.com/" ,"bgColor": getRandomColor(), logo_url:"https://pghwong.com/wp-content/uploads/2018/07/pgh-wong-engineering-standard-logo.png"},
    { "name": "PSI Intertek Inc.", "website": "https://www.intertek.com/building/psi/" , logo_url:"https://www.intertek.com/globalassets/_media/co-branded-logos/psi.svg","bgColor": getRandomColor()},
    { "name": "Puris Corp", "website": "https://puriscorp.com/" ,logo_url: puris_logo,"bgColor": getRandomColor()},
    { "name": "RS&H", "website": "https://www.rsandh.com/" ,"bgColor": getRandomColor()},
    { "name": "Sagres Construction", "website": "https://www.sagresconstruction.com/" , logo_url:sagres_logo,"bgColor": getRandomColor()},
    { "name": "Schnabel Engineering", "website": "https://www.schnabel-eng.com/" , logo_url: schnabel_logo,"bgColor": getRandomColor()},
    { "name": "Schnabel Foundations", "website": "https://www.schnabel.com/" , logo_url: schnabel_foundations_logo,"bgColor": getRandomColor()},
    { "name": "Shirley Contracting Company, LLC", "website": "https://shirleycontracting.com/" ,"bgColor": getRandomColor()},
    { "name": "Skanska", "website": "https://www.skanska.com/" , logo_url: skanska_svg_logo,"bgColor": getRandomColor()},
    { "name": "T.Y. Lin International", "website": "https://www.tylin.com/" ,"bgColor": getRandomColor()},
    { "name": "Terra Site Constructors", "website": "https://terraconstructs.com/" ,"bgColor": getRandomColor(), logo_url:"https://terraconstructs.com/wp-content/uploads/Terra-Constructs-Logo-Retina-e1702596186859.png"},
    { "name": "Terracon", "website": "https://www.terracon.com/" ,"bgColor": getRandomColor(), logo_url: terracon_logo},
    { "name": "TGM Construction", "website": "https://www.tgmconstruction.co/", logo_url: tgm_logo ,"bgColor": getRandomColor()},
    { "name": "The King's Masons", "website": "https://kingsmasons.com/" ,"bgColor": getRandomColor(), logo_url: kings_masons_logo},
    { "name": "The Plan Source", "website": "http://www.plan-source.com/" , logo_url: plan_source_logo ,"bgColor": getRandomColor()},
    { "name": "Thomson & Cooke Architects", "website": "https://www.thomsoncooke.com/", logo_url: thomson_and_cooke_logo ,"bgColor": getRandomColor()},
    { "name": "Traylor Bros., Inc.", "website": "https://www.traylor.com/", logo_url: traylor_logo, "bgColor": getRandomColor() },
    { "name": "VDOT", "website": "https://www.vdot.virginia.gov/" , logo_url:"https://www.vdot.virginia.gov/media/vdotvirginiagov/website-developers-only/site-assets/images/vdot-logo.png","bgColor": getRandomColor()},
    { "name": "Volkert", "website": "https://volkert.com/" ,"bgColor": getRandomColor()},
    { "name": "Wengell, McDonnell & Costello, Inc.", "website": "https://wmcengineers.com/", logo_url: wmc_logo ,"bgColor": getRandomColor()},
    { "name": "Whitman, Requardt and Associates, LLP", "website": "https://wrallp.com/" ,"bgColor": getRandomColor()},
    { "name": "WMATA", "website": "https://www.wmata.com/" ,"bgColor": getRandomColor()},
    { "name": "Wright Angle Consulting, PLLC", "website": "https://wrightanglepllc.com/" ,"bgColor": getRandomColor(), logo_url: wright_angle_logo},
    { "name": "WSP", "website": "https://www.wsp.com/" , logo_url:"https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/WSP_logo.svg/102px-WSP_logo.svg.png","bgColor": getRandomColor()},
    { "name": "WSSC", "website": "https://www.wsscwater.com/" ,"bgColor": getRandomColor()}
  ];

  // Function to get logo URL - prefer logo_url, fallback to Brandfetch API
  const getLogoUrl = (client) => {
    // First check if client has a direct logo_url
    if (client.logo_url) {
      return client.logo_url;
    }
    
    // Fallback to Brandfetch CDN API if website exists
    // Brandfetch provides high-quality logos similar to Clearbit
    if (!client.website) return null;
    try {
      const domain = new URL(client.website).hostname.replace('www.', '');
      return `https://cdn.brandfetch.io/${domain}?c=1idVUSjiMwc2sBReVsS`;
    } catch (e) {
      return null;
    }
  };

  // Function to get initials from company name
  const getInitials = (name) => {
    const words = name.split(' ');
    if (words.length === 1) return name.substring(0, 2).toUpperCase();
    return words.slice(0, 2).map(word => word[0]).join('').toUpperCase();
  };

  // Function to handle logo load error - show initials instead
  const handleLogoError = (e) => {
    const logoWrapper = e.target.closest('.logo-wrapper');
    if (logoWrapper) {
      logoWrapper.style.display = 'none';
    }
    const initialsEl = e.target.closest('.logo-container')?.querySelector('.initials-container');
    if (initialsEl) {
      initialsEl.style.display = 'flex';
    }
  };

  // Brandfetch answers "no logo found" with a tiny 40x40 placeholder image that loads
  // successfully, which used to leave a blank hexagon. Treat it as a failed logo so the
  // initials show instead.
  const handleLogoLoad = (e) => {
    const img = e.target;
    if (img.src.includes('cdn.brandfetch.io') && img.naturalWidth <= 48) {
      handleLogoError(e);
      return;
    }
    // Very wide, short logos (e.g. Greeley and Hansen) are limited by the hexagon's
    // width and end up tiny; let them use the full middle band, where it is widest.
    if (img.naturalHeight && img.naturalWidth / img.naturalHeight > 4.5) {
      img.classList.add('client-logo-wide');
    }
  };

  return (
    <div className="clients-page">
      {/* Hero Section */}
      <section className="clients-hero">
        <div className="">
          <div className="clients-hero-content">
            <h1 className="clients-hero-title">
              Building Tomorrow&apos;s World
              <span className="highlight-text"> Together</span>
            </h1>
            <p className="clients-hero-subtitle">
              Partnering with industry leaders across engineering, construction, and technology sectors to deliver excellence in every project
            </p>
            <div className="clients-stats">
              <div className="stat-item">
                <div className="stat-number">{clients.length}+</div>
                <div className="stat-label">Trusted Partners</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">15+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">500+</div>
                <div className="stat-label">Projects Delivered</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Honeycomb Grid Section */}
      <section className="clients-honeycomb-section">
        <div className="">
          <div className="honeycomb-container">
            <ResponsiveHoneycomb
              defaultWidth={1200}
              size={90}
              items={clients}
              renderItem={(client) => (
                <Hexagon className="hexagon-item">
                  <div className="hexagon-content">
                    {/* Front Face - Logo or Initials */}
                    <div className="hexagon-face hexagon-front">
                      <div className="logo-container">
                        {getLogoUrl(client) && (
                          <div className="logo-wrapper">
                            <img 
                              src={getLogoUrl(client)} 
                              alt={client.name} 
                              loading="lazy"
                              className="client-logo"
                              onError={handleLogoError}
                              onLoad={handleLogoLoad}
                            />
                          </div>
                        )}
                        <div 
                          className="initials-container"
                          style={{ display: getLogoUrl(client) ? 'none' : 'flex' }}
                        >
                          <span className="initials-text">
                            {getInitials(client.name)}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Back Face - Company Name */}
                    <div 
                      className="hexagon-face hexagon-back"
                      style={{
                        background: client.bgColor || 'linear-gradient(135deg, rgba(39, 149, 208, 0.9) 0%, rgba(40, 167, 69, 0.9) 100%)'
                      }}
                    >
                      <div className="company-info">
                        <h3 className="company-name">{client.name}</h3>
                        {client.website && (
                          <a 
                            href={client.website} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="company-website"
                            onClick={(e) => e.stopPropagation()}
                          >
                            Visit Website →
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </Hexagon>
              )}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="clients-cta-section">
        <div className="">
          <div className="clients-cta-card">
            <div className="cta-content">
              <h2 className="cta-title">Ready to Join Our Network?</h2>
              <p className="cta-description">
                Partner with DGMTS and experience the difference that expertise, dedication, and innovation can make for your next project.
              </p>
              <div className="cta-features">
                <div className="feature-item">
                  <span className="feature-icon">✓</span>
                  <span>Industry-Leading Expertise</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">✓</span>
                  <span>Proven Track Record</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">✓</span>
                  <span>Collaborative Approach</span>
                </div>
              </div>
              <div className="cta-actions">
                <a href="/contact" className="btn btn-primary btn-lg">Start a Partnership</a>
                <a href="/about" className="btn btn-secondary btn-lg">Learn More</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ClientsPage;
