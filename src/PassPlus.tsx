import passPlusImage from "./assets/images/Pass_Plus_Logo.png";
const PassPlusLogo = () => {
  return (
      <div className="bg-gray-100 bg-blend-normal inline-block overflow-hidden" style={{ width: '58px', height: 'auto' }}> 
      <a href="https://www.gov.uk/pass-plus" target="_blank" rel="noreferrer">
      <img 
        src={passPlusImage} 
        alt="Pass Plus Logo" 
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
};

export default PassPlusLogo;