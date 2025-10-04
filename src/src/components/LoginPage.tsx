import { useState } from 'react';
import svgPaths from "../imports/svg-jz2xrexjqy";
import imgImage4 from "figma:asset/5017518084d8e2da3eb7a4d8843f9a47b53a628c.png";
import imgInstagram from "figma:asset/f84727ee43d25ab1ff7ed6cb4ad7423f545650d3.png";
import imgFacebook from "figma:asset/9e84bcc22ab8ec23ae4971f225dee1b960d2f65f.png";
import imgTwitterX from "figma:asset/82a634843217f18585931b768ead7c64b575403b.png";

interface LoginPageProps {
  onNavigateToRegister: () => void;
  onLogin: (username: string, password: string) => void;
}

export function LoginPage({ onNavigateToRegister, onLogin }: LoginPageProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [loginForm, setLoginForm] = useState({
    username: '',
    password: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setLoginForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(loginForm.username, loginForm.password);
  };

  const handleForgotPassword = () => {
    alert('Forgot password functionality would be implemented here');
  };

  return (
    <div className="bg-white relative w-[1400px] h-[888px] mx-auto">
      {/* Background Image */}
      <div className="absolute h-[888px] left-[-39px] top-0 w-[1478px]" data-name="image 4">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage4} />
      </div>
      
      {/* Background Overlay */}
      <div className="absolute bg-[rgba(143,208,198,0.32)] h-[888px] left-0 opacity-70 top-0 w-[1400px]" />
      
      {/* Main Login Container */}
      <div className="absolute bg-[rgba(255,251,251,0.56)] h-[647px] left-[666px] rounded-[15px] shadow-[10px_4px_4px_0px_rgba(0,0,0,0.25)] top-[43px] w-[623px]" />
      
      {/* Login Button */}
      <button
        onClick={handleSubmit}
        className="absolute bg-[#2a7a6e] h-[46px] left-[884px] rounded-[10px] top-[526px] w-[232px] hover:bg-[#245a50] transition-colors cursor-pointer flex items-center justify-center"
      >
        <p className="font-['Montserrat:SemiBold',_sans-serif] font-semibold h-[35px] leading-[1.3] text-[32px] text-white">Login</p>
      </button>
      
      {/* Username Field */}
      <div className="absolute h-[58px] left-[763px] top-[281px] w-[437px]" data-name="Username Field">
        <div className="absolute bottom-[-13.79%] left-[-0.46%] right-[-1.37%] top-0">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 445 66">
            <g filter="url(#filter0_d_23_45)" id="Username Field">
              <path d={svgPaths.p9d84800} fill="#8FD0C6" fillOpacity="0.2" shapeRendering="crispEdges" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="66" id="filter0_d_23_45" width="445" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dx="2" dy="4" />
                <feGaussianBlur stdDeviation="2" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_23_45" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_23_45" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
        <input
          type="text"
          value={loginForm.username}
          onChange={(e) => handleInputChange('username', e.target.value)}
          className="absolute inset-0 bg-transparent px-4 outline-none text-black placeholder-gray-500 text-[16px]"
          placeholder="Enter username"
        />
      </div>
      
      {/* Password Field */}
      <div className="absolute h-[58px] left-[763px] top-[433px] w-[437px]" data-name="Password Field">
        <div className="absolute bottom-[-13.79%] left-[-0.46%] right-[-1.37%] top-0">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 445 66">
            <g filter="url(#filter0_d_23_45)" id="Username Field">
              <path d={svgPaths.p9d84800} fill="#8FD0C6" fillOpacity="0.2" shapeRendering="crispEdges" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="66" id="filter0_d_23_45" width="445" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dx="2" dy="4" />
                <feGaussianBlur stdDeviation="2" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_23_45" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_23_45" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
        <input
          type={showPassword ? "text" : "password"}
          value={loginForm.password}
          onChange={(e) => handleInputChange('password', e.target.value)}
          className="absolute inset-0 bg-transparent px-4 pr-12 outline-none text-black placeholder-gray-500 text-[16px]"
          placeholder="Enter password"
        />
      </div>
      
      {/* Password Eye Icon */}
      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute h-[27px] left-[1155px] top-[449px] w-[26px] cursor-pointer hover:opacity-70 transition-opacity"
      >
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26 27">
          <g id="mdi:eye">
            <path d={svgPaths.p23e3b500} fill="black" id="Vector" />
          </g>
        </svg>
      </button>
      
      {/* User Label */}
      <div className="[text-shadow:rgba(0,0,0,0.25)_3px_4px_4px] absolute font-['Inter:Semi_Bold',_sans-serif] font-semibold h-[49px] leading-[1.3] left-[819px] not-italic opacity-70 text-[28px] text-black top-[232px] w-[229px]">
        <p className="mb-0">User</p>
      </div>
      
      {/* Password Label */}
      <p className="[text-shadow:rgba(0,0,0,0.25)_3px_4px_4px] absolute font-['Inter:Semi_Bold',_sans-serif] font-semibold h-[49px] leading-[1.3] left-[819px] not-italic opacity-70 text-[28px] text-black top-[386px] w-[229px]">Password</p>
      
      {/* Lock Icon */}
      <div className="absolute left-[774px] size-[34px] top-[383px]" data-name="solar:lock-bold">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34 34">
          <g id="solar:lock-bold">
            <path clipRule="evenodd" d={svgPaths.p1c8a4280} fill="black" fillRule="evenodd" id="Vector" />
          </g>
        </svg>
      </div>
      
      {/* Don't have an account */}
      <p className="absolute font-['Inter:Semi_Bold',_sans-serif] font-semibold h-[25px] leading-[1.3] left-[808px] not-italic text-[22px] text-black top-[625px] w-[313px]">Don't have an account?</p>
      
      {/* Sign up Link */}
      <button
        onClick={onNavigateToRegister}
        className="absolute font-['Inter:Semi_Bold',_sans-serif] font-semibold h-[25px] leading-[1.3] left-[1079px] not-italic text-[#2a7a6e] text-[22px] top-[627px] w-[121px] cursor-pointer hover:underline"
      >
        Sign up
      </button>
      
      {/* Forgot Password */}
      <button
        onClick={handleForgotPassword}
        className="absolute font-['Inter:Semi_Bold',_sans-serif] font-semibold h-[22px] leading-[1.3] left-[917px] not-italic text-[#2a7a6e] text-[20px] top-[590px] w-[179px] cursor-pointer hover:underline"
      >
        Forgot Password
      </button>
      
      {/* Login Title */}
      <p className="absolute font-['Montserrat:Bold',_sans-serif] font-bold leading-[normal] left-[874px] text-[70px] text-black text-nowrap top-[81px] whitespace-pre">Login</p>
      
      {/* User Icon */}
      <div className="absolute left-[774px] top-[234px] w-[27px] h-[26px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27 26">
          <path clipRule="evenodd" d={svgPaths.p38675700} fill="black" fillRule="evenodd" id="Vector" />
        </svg>
      </div>
      
      {/* Footer */}
      <div className="absolute h-[158px] left-0 top-[730px] w-[1400px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1400 158">
          <path d="M0 0H1400V158H0V0Z" fill="#2A7A6E" id="Rectangle 4" />
        </svg>
      </div>
      
      {/* Social Media Icons */}
      <div className="absolute contents left-[1128px] top-[750px]">
        <div className="absolute h-[37.419px] left-[1176.73px] top-[750px] w-[59.236px]" data-name="Instagram">
          <img alt="Instagram" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={imgInstagram} />
        </div>
        <div className="absolute h-[29.765px] left-[1128px] top-[753.4px] w-[56.37px]" data-name="Facebook">
          <img alt="Facebook" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={imgFacebook} />
        </div>
        <div className="absolute h-[34.017px] left-[1232.14px] top-[751.7px] w-[56.37px]" data-name="TwitterX">
          <img alt="Twitter/X" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={imgTwitterX} />
        </div>
      </div>
    </div>
  );
}