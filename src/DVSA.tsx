import DVSALogo from "./assets/images/DVSAlogo.png";

const DvsaLogo = () => {
  return (
    <div className="bg-gray-100 bg-blend-normal inline-block overflow-hidden" style={{ width: '58px', height: 'auto' }}> 
    <a href="https://www.gov.uk/government/organisations/driver-and-vehicle-standards-agency" target="_blank" rel="noreferrer">
      <img 
        src={DVSALogo} 
        alt="DVSA Logo" 
        className="mix-blend-multiply max-w-none" 
        style={{ 
          width: '60px', 
          height: 'auto',
          margin: '-2px' 
        }} 
      />
    </a>
    </div>
  );
}

export default DvsaLogo;